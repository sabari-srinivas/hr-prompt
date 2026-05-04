# Mentor Prompt Cookbook

**The six universal prompts for AI Immersion · 5 May 2026**

Paste these into Copilot Chat or Gemini Enterprise *as-is*. They work across all five challenge cards — only the data changes. Pod members don't fill in any blanks; AI figures out what's relevant from the uploaded data.

> **Run the six in sequence inside one chat thread.** The previous step's output is what the next step builds on. Don't open a new chat for each step.

---

## 1 · Explore and Understand the Data

> I have this data. Before we do anything with it, walk me through what's in here. How many rows, what each column means, what the values look like, what's typical, what's unusual. Help me understand what I'm working with. If you spot anything that looks weird or worth a closer look, point it out.

---

## 2 · Classify the Data with Justifications

> Read through every row and classify it into the right category. Add the category and a short one-line reason as new columns for all rows. Show me the first 5 in the chat for a spot-check, **and save the complete updated dataset as a new CSV / Excel file for me to download.**

---

## 3 · Find Insights and Patterns

> Step back from the rows. What patterns do you see? What's not random? Cross-tab, group, compare — whatever makes sense for this data. Tell me the three most important things this data is saying. Use real numbers, not generic statements. Don't include any pattern based on gender, age, religion, marital status, parental status, or disability.
>
> For each key pattern, **include a chart or visualisation that makes the finding immediately obvious** — don't just describe it in words.
>
> **CRITICAL INSTRUCTION:** Do NOT generate, output, or include any OCR text, transcriptions, or raw text dumps of the generated charts in your response. Only provide your written analysis and the chart images themselves.

---

## 4 · Sanity Check for Accuracy and Bias

> Look back at what you concluded. First — show me your working. Which specific rows or numbers drove these patterns? Are any of them based on small samples or weak signals? Second — could any of these rules or patterns disadvantage women, older workers, parents, or any protected group, even though we didn't directly use those attributes? Be honest if you spot something to worry about.

---

## 5 · Sum It Up — Briefing + PowerPoint

> Turn this into something I can show my boss. Give me **two things**:
>
> **(a)** A one-page written briefing in the chat: the question we asked, the three biggest findings with numbers, what HR should do next, and what we couldn't conclude. Tight prose, no fluff.
>
> **(b)** A **PowerPoint deck saved as a .pptx file I can download**. Convert the briefing into slides. **Embed the charts from Step 3** in the relevant findings slides — don't drop them. Use the following style consistently across every slide:
>
> - **Aspect ratio:** 16:9 widescreen
> - **Font:** Calibri throughout — 32pt slide titles, 18pt body, 12pt footnotes
> - **Colours:** white background, dark navy (#1E2761) for headings, charcoal (#1E293B) for body text, one gold accent (#F2A93B) for key numbers and highlights
> - **Structure:** title slide → 1 slide per finding (with the chart embedded) → 1 "what HR should do next" slide → 1 closing slide with the open questions
> - **Numbers:** display key stats as large callouts, not buried in paragraphs
>
> Do NOT dump the slide content as text in the chat — produce the .pptx file as the deliverable.

---

## 6 · Draft Personalised Content

> Now write personalised content based on what we've found. For each person it applies to, draft a short [letter / conversation / intro / message] using their actual situation — name, role, the specific signal that flagged them. Don't be generic. About 80 words each.

---

## How the six map to each card

Same six prompts. Different ingredients per card.

| | Card 1 · Listening | Card 2 · Flight Risk | Card 3 · Fair Play | Card 4 · Skills X-Ray | Card 5 · Inbox Diet |
|---|---|---|---|---|---|
| **1. Explore** | 500 comments + BU + tenure + grade | 800 employees + 13 signals + leaver flag | 200 profiles + 30 complaints | 50 bench + 12 open roles | 30 comms + 200 employees + rules sheet |
| **2. Classify** | sentiment + theme per comment | risk bucket per employee | complaint type per case | "what they can do" profile per row | comm category per comm |
| **3. Insights** | top themes by BU & tenure | 5 signals that differentiate leavers | which managers concentrate complaints | top 3 matches per role | which segments respond to which comms |
| **4. Sanity check** | which BUs have weak samples | does scorecard correlate with protected attrs | are verdicts defensible | does matching disadvantage any group | THE punchline — segmentation bias audit |
| **5. Sum it up + PPT** | board-ready listening report | "save these 30 people" memo | lessons-for-next-cycle memo | RMG mobility recommendations | smart send-plan |
| **6. Personalised content** | 30-day actions per theme | manager conversation for top 10 | two conversations per complaint | skill-gap learning plan per top match | 1,000 personalised intros |

---

## Three things the mentor reminds the pod

**1 · One thread per challenge.** Don't start a new chat for each prompt. AI keeps context across the conversation — the answer to Prompt 3 builds on the file Prompt 2 produced.

**2 · After Prompt 2, the pod is working off the saved file.** Tell pods explicitly: *"the original spreadsheet is now superseded by the file Step 2 just saved. From here on, refer to that one."*

**3 · If a step doesn't deliver what was asked,** the fix is almost always to **paste the prompt again with one extra line of clarification** — not to argue with AI. Common fixes:
- "Save it as a downloadable file." *(Step 2 — if no file appeared)*
- "Show the chart, don't describe it." *(Step 3 — if AI just wrote text)*
- "Convert to .pptx and don't show me the slide text." *(Step 5 — if no deck appeared)*

---

*AI Immersion for HR · Chennai Pilot · 5 May 2026 · TCS HR Talent Transformation × AI Practice*
