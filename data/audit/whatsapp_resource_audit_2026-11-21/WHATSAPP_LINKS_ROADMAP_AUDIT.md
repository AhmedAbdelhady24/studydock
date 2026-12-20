# WhatsApp saved-links audit — Product Engineer → Forward Deployed Engineer

**Audit date:** 21 November 2026  
**Primary source:** user-supplied WhatsApp self-chat ZIP (`chat.txt` and `chat.md`)  
**Comparison baseline:** StudyDock Product Engineer 45-week + FDE V5 complete ZIP  
**Decision:** **Keep V5 as the curriculum; add four narrowly scoped references, not a new course.**

## Scope and privacy

- Scanned the two export representations as one self-chat (not two different conversations): **227 URL occurrences / 222 unique raw URLs**, including **76 GitHub URL occurrences**. Duplicates include repeated repositories and URL representations with slightly different formatting.
- The source contains a mixture of developer links, learning links, work/Jira links, shopping links, social posts, shorteners, and sensitive personal material. The audit **does not reproduce personal messages, phone numbers, private workspace references, shortened links, credentials, or the raw archive**.
- A string consistent with a bot/API access credential appeared in the export. **Rotate or revoke it if still valid**; the exact value is deliberately omitted.
- The high-priority resource URLs below were checked against their publishers' public pages. The remainder were screened by visible URL/topic; they were **not all individually opened or independently assessed**.
- The current StudyDock baseline remains **12 CS50x weeks, 33 Product Engineer weeks, and 6 optional FDE weeks**, totaling 766 task IDs. No CSV or database records were changed in this audit.

## 1. Worth adding: four short references

These are **learning/reference additions only**. They should be embedded in existing weekly activities and replace redundant optional reading, not create new mandatory tasks or expand the timeline.

| Decision | Resource | Exact placement | How to use it / evidence | Added course? |
|---|---|---|---|---|
| **ADD reference** | [Google Chrome: Modern Web Guidance](https://developer.chrome.com/docs/modern-web-guidance) | Core W6–7 (browser/CSS), revisit in W25 (quality/accessibility) | Use official HTML, CSS, accessibility, cross-browser and performance guides to review **one feature you implement yourself**. Capture a before/after diff and a brief explanation of the browser standard used. | No |
| **ADD reference** | [Vercel AI SDK UI — official docs](https://ai-sdk.dev/docs/ai-sdk-ui/overview) | Optional FDE W3 (human override, structured outputs, streaming UI) | Read the pages for streaming, tool state/error handling and UI integration **only as needed** for the existing FeedbackHub AI feature. **Version warning:** the official docs currently say AI SDK v7, but your owned course targets v6. Pin your package version and read matching version docs/migration guidance before copying code. | No |
| **ADD reference** | [Stanford CS329Z: Engineering AI Agents (Fall 2026)](https://cs329z.stanford.edu/) | Optional FDE W4–5 (retrieval, tool use and evaluations) | Select the published **RAG** and **Tool Use & Function Calling** lecture(s) or slides; compare them with your existing permission-filtered retrieval and tool-gating design. Do not attempt the full quarter-long course or its assignments. | No |
| **ADD reference** | [Google: Anatomy of Harness Engineering](https://developers.googleblog.com/the-anatomy-of-harness-engineering-how-to-evaluate-iterate-and-guard-ai-coding-agents/) | Optional FDE W5 (evaluations, regression protection, observability) | Add **three observable behavioral assertions** to the existing FDE evaluation harness, e.g. rejects unauthorized retrieval, waits for approval before sensitive tool calls, and runs a validator before declaring success. Keep end-to-end acceptance tests too. | No |

**Budget rule:** allocate these within the existing reading/review/evaluation time rather than incrementing the weekly 15–18-hour target. No new required videos, DSA problem slots, or tasks.

## 2. Useful, but don't put on the required roadmap

| Classification | Saved resource | Reason / placement |
|---|---|---|
| **OPTIONAL** | [Hugging Face AI Agents Course](https://huggingface.co/learn/agents-course/en/unit0/introduction) | Free course, but its Python-oriented agent-framework coverage overlaps AIHero, Maxime Labonne and the existing elective. If stuck, consult **Unit 1** or **Bonus Unit 2: Observability and Evaluation** in FDE W4–5. Don't commit to full completion. |
| **OPTIONAL** | [Anthropic: AI-native SDLC playbook](https://claude.com/resources/articles/the-ai-native-sdlc-playbook) | Practical governance/delivery reference for FDE W6 or core W26. It is an article, **not** a reason to adopt another full development methodology. |
| **OPTIONAL** | [Paweł Huryn: Product Engineering skills](https://github.com/phuryn/product-engineering) | Can provide a product-discovery or independent-review checklist for FeedbackHub core W27–29. Avoid its “no coding needed” workflows when you are explicitly training **independent coding competence**. No bulk skill installation. |
| **REFERENCE** | [Upstash Context7](https://github.com/upstash/context7) | Tool for accessing updated package documentation; do not substitute it for reading official docs or understanding code yourself. |
| **REFERENCE** | [Docker agent skills](https://github.com/docker/skills) | A troubleshooting aid for core W26, not a separate course or replacement for manual Docker/CI understanding. |
| **REFERENCE** | [Google LangExtract](https://github.com/google/langextract) / [VectifyAI PageIndex](https://github.com/VectifyAI/PageIndex) | Alternative structured-extraction and retrieval techniques; experiment **only if** the FDE capstone's current retrieval approach demonstrably fails. Avoid tool-hopping. |
| **REFERENCE** | [Google Agent Executor (AX)](https://github.com/google/ax) | Agent orchestration architecture case study; the elective already has an agent stack. No framework switch. |
| **REFERENCE** | [A2UI](https://a2ui.org/) / [Vercel JSON Render](https://github.com/vercel-labs/json-render) | Generative UI exploration, useful to a **separate personal assistant/UI project**, not a prerequisite for FeedbackHub or FDE readiness. |
| **REFERENCE** | [Devhints](https://devhints.io/), [regex101](https://regex101.com/), [Can I Use](https://caniuse.com/), [JSON Crack](https://jsoncrack.com/) | Handy on-demand developer tools, not study tasks. |
| **REFERENCE** | [Google's open-source Modern Web Guidance repo](https://github.com/GoogleChrome/modern-web-guidance) | Same material as the official Chrome guide above, not a fifth distinct addition. |

## 3. Skip or defer

- **Stanford CS329A: Self-Improving AI Agents** — an advanced research-heavy 2025 course about model improvement and agent research. [Course](https://cs329a.stanford.edu/). Relevant only if your future focus shifts toward agent research; CS329Z is a better FDE fit.
- **Most agent skill packs and orchestration frameworks** (`obra/superpowers`, `anthropics/skills`, UI/UX skill collections, Hermes plug-ins, browser automation agents, routing tools): you already have a substantial agentic workflow, and the skill-cleanup audit showed why uncontrolled installation is costly. Use known single-purpose references as needed; no new curriculum module.
- **Product management certificates / generic PM classes**: redundant with your delivery background and unrelated to rebuilding independent coding ability.
- **Model training from scratch, local-LLM/OCR/TTS experiments, and exotic RAG libraries**: interesting independent projects, not core Product Engineer prerequisites. Don't displace React, backend testing, shipping, or customer deployments.
- **Paid system-design or coding courses**: the baseline already includes owned material and free references. None of these saved links proves a required paid-course gap.
- **Shopping, personal, short-link-only, job application, private work/Jira, ecommerce and unverified download links**: excluded from this learning audit. Do not auto-follow or embed them.

## 4. Unresolved quality checks

1. AI SDK **v6/v7 drift** is real: the official documentation currently prominently references v7. Keep the elective on a version-locked implementation; review compatibility before using any v7 examples. This is **not** a recommendation to buy an updated course.
2. Stanford CS329Z provides a **course syllabus with selected public lecture material**. Do not assume full enrollment, official graded assignments, or certificate access.
3. The linked Aakash Gupta/Hamel Husain [AI evals article](https://www.news.aakashg.com/p/ai-evals) is marked **Paid** by its publisher, so it is **not** proposed as a required reference or purchase. Google's free harness-engineering guide supplies the core insight.
4. Third-party skills and GitHub repositories are code sources, not trusted executable instructions. Review their license, recent changes and requested permissions before installation.
5. The baseline's budget for CS50x problem sets, especially algorithms and memory, remains the more important schedule risk than any missing URL.

## 5. Final verdict

**Approve V5 with a tiny reading/reference patch.** No new purchased course, no new mandatory certification, no additional roadmap phase, no change to the 66 named DSA problems, and no CS50x distraction. The valuable new resources support browser platform literacy, a version-correct LLM UI, robust agent design, and behavioral evaluations.

**StudyDock safety:** This audit makes **no import changes**. If approved for a final revision, link these references inside existing task descriptions/Markdown only, preserve all IDs and flags, test description upserts on staging, and keep the original V5 ZIP as the rollback baseline.

---

### Public pages checked

- Google Chrome — Modern Web Guidance: https://developer.chrome.com/docs/modern-web-guidance
- Google Developers Blog — Harness Engineering: https://developers.googleblog.com/the-anatomy-of-harness-engineering-how-to-evaluate-iterate-and-guard-ai-coding-agents/
- Stanford CS329Z — Fall 2026: https://cs329z.stanford.edu/
- Stanford CS329A — Autumn 2025: https://cs329a.stanford.edu/
- Vercel AI SDK UI: https://ai-sdk.dev/docs/ai-sdk-ui/overview
- Hugging Face Agents Course: https://huggingface.co/learn/agents-course/en/unit0/introduction
- Anthropic AI-native SDLC: https://claude.com/resources/articles/the-ai-native-sdlc-playbook
- Paweł Huryn Product Engineering: https://github.com/phuryn/product-engineering
- Aakash Gupta / Hamel Husain AI evals: https://www.news.aakashg.com/p/ai-evals

*Other technical URLs were reviewed for topical relevance, not all independently verified. No raw WhatsApp content is included.*
