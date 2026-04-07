import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useGetAllFAQs } from "@/hooks/useQueries";
import { motion } from "motion/react";
import type { FAQItem } from "../backend.d";

const FALLBACK_FAQS: FAQItem[] = [
  {
    question: "What is BuildAI and how does it work?",
    answer:
      "BuildAI is an AI-powered platform that turns your plain-language descriptions into fully functional applications. Our AI agents handle all the coding, design, and deployment automatically.",
  },
  {
    question: "Do I need coding experience?",
    answer:
      "Not at all. Just describe what you want in plain English, and BuildAI takes care of everything.",
  },
  {
    question: "What types of apps can I build?",
    answer:
      "Websites, mobile apps, internal tools, dashboards, e-commerce stores, social platforms — if you can describe it, BuildAI can build it.",
  },
  {
    question: "How is BuildAI different from no-code tools?",
    answer:
      "Unlike no-code drag-and-drop builders, BuildAI uses AI agents to write real production code that you can export, modify, and host anywhere.",
  },
];

export function FAQSection() {
  const { data: faqs, isLoading } = useGetAllFAQs();
  const displayFAQs = faqs && faqs.length > 0 ? faqs : FALLBACK_FAQS;

  return (
    <section id="faq" className="py-24 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="text-sm font-semibold text-neon-cyan uppercase tracking-widest mb-3">
            FAQ
          </p>
          <h2 className="font-display font-bold text-4xl sm:text-5xl text-foreground mb-4">
            Got questions?
          </h2>
          <p className="text-muted-foreground text-lg">
            Everything you need to know about BuildAI.
          </p>
        </motion.div>

        {/* Accordion */}
        {isLoading ? (
          <div className="flex flex-col gap-3" data-ocid="faq.loading_state">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="card-surface rounded-xl h-14 animate-pulse"
              />
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Accordion
              type="single"
              collapsible
              className="flex flex-col gap-2"
            >
              {displayFAQs.map((faq) => (
                <AccordionItem
                  key={faq.question}
                  value={faq.question}
                  className="card-surface rounded-xl border-none px-5"
                >
                  <AccordionTrigger className="text-left font-semibold text-foreground py-4 hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground text-base leading-relaxed pb-4">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>
        )}
      </div>
    </section>
  );
}
