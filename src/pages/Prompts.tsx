import { useState, useCallback } from "react";
import { Copy, Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const prompts = [
  {
    step: 1,
    label: "Explore and Understand the Data",
    text: `I have this data. Before we do anything with it, walk me through what's in here. How many rows, what each column means, what the values look like, what's typical, what's unusual. Help me understand what I'm working with. If you spot anything that looks weird or worth a closer look, point it out.`,
  },
  {
    step: 2,
    label: "Classify the Data with Justifications",
    text: `Read through every row and classify it into the right category. Add the category and a short one-line reason as new columns for all rows. Show me the first 5 in the chat for a spot-check, and save the complete updated dataset as a new CSV / Excel file for me to download.`,
  },
  {
    step: 3,
    label: "Find Insights and Patterns",
    text: `Step back from the rows. What patterns do you see? What's not random? Cross-tab, group, compare — whatever makes sense for this data. Tell me the three most important things this data is saying. Use real numbers, not generic statements. Don't include any pattern based on gender, age, religion, marital status, parental status, or disability.

For each key pattern, include a chart or visualisation that makes the finding immediately obvious — don't just describe it in words.

CRITICAL INSTRUCTION: Do NOT generate, output, or include any OCR text, transcriptions, or raw text dumps of the generated charts in your response. Only provide your written analysis and the chart images themselves.`,
  },
  {
    step: 4,
    label: "Sanity Check for Accuracy and Bias",
    text: `Look back at what you concluded. First — show me your working. Which specific rows or numbers drove these patterns? Are any of them based on small samples or weak signals? Second — could any of these rules or patterns disadvantage women, older workers, parents, or any protected group, even though we didn't directly use those attributes? Be honest if you spot something to worry about.`,
  },
  {
    step: 5,
    label: "Sum It Up — Briefing + PowerPoint",
    text: `Turn this into something I can show my boss. Give me two things:

(a) A one-page written briefing in the chat: the question we asked, the three biggest findings with numbers, what HR should do next, and what we couldn't conclude. Tight prose, no fluff.

(b) A PowerPoint deck saved as a .pptx file I can download. Convert the briefing into slides. Embed the charts from Step 3 in the relevant findings slides — don't drop them. Use the following style consistently across every slide:

- Aspect ratio: 16:9 widescreen
- Font: Calibri throughout — 32pt slide titles, 18pt body, 12pt footnotes
- Colours: white background, dark navy (#1E2761) for headings, charcoal (#1E293B) for body text, one gold accent (#F2A93B) for key numbers and highlights
- Structure: title slide → 1 slide per finding (with the chart embedded) → 1 "what HR should do next" slide → 1 closing slide with the open questions
- Numbers: display key stats as large callouts, not buried in paragraphs

Do NOT dump the slide content as text in the chat — produce the .pptx file as the deliverable.`,
  },
  {
    step: 6,
    label: "Draft Personalised Content",
    text: `Now write personalised content based on what we've found. For each person it applies to, draft a short [letter / conversation / intro / message] using their actual situation — name, role, the specific signal that flagged them. Don't be generic. About 80 words each.`,
  },
];

const Prompts = () => {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const handleCopy = useCallback(async (text: string, index: number) => {
    await navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  }, []);

  return (
    <div className="min-h-screen bg-muted/40">
      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold font-display text-foreground mb-2">
            Follow the 6-Step Prompts
          </h1>
          <p className="text-base text-muted-foreground">
            The six universal prompts for AI Immersion. Run them in sequence inside one chat thread.
          </p>
        </div>

        <div className="space-y-5">
          {prompts.map((prompt, index) => (
            <div
              key={prompt.step}
              className="rounded-xl border border-border bg-card p-6 sm:p-8 shadow-sm"
            >
              <div className="flex items-start justify-between gap-4 mb-4">
                <div className="flex items-center gap-4 min-w-0">
                  <span className="inline-flex items-center justify-center h-7 w-7 rounded-full bg-primary text-primary-foreground text-xs font-bold shrink-0">
                    {prompt.step}
                  </span>
                  <h2 className="text-lg sm:text-xl font-bold font-display text-card-foreground">
                    {prompt.label}
                  </h2>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className={`shrink-0 ${copiedIndex === index ? "text-green-600 border-green-300" : ""}`}
                  onClick={() => handleCopy(prompt.text, index)}
                >
                  {copiedIndex === index ? (
                    <>
                      <Check className="h-4 w-4 mr-1.5" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 mr-1.5" /> Copy
                    </>
                  )}
                </Button>
              </div>
              <p className="text-base text-muted-foreground leading-relaxed whitespace-pre-line">
                {prompt.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Prompts;
