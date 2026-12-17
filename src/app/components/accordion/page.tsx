import type { Metadata } from "next";
import Accordion from "@/components/accordion/Accordion";
import { faqItems } from "@/app/constants/accordion";

export const metadata: Metadata = {
  title: "Accordion",
};

export default function AccordionPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-8 sm:py-16">
      <header className="mb-10 sm:mb-12">
        <p className="text-xs font-semibold tracking-widest text-indigo-400 uppercase">
          Component
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          Accordion
        </h1>
        <p className="mt-4 max-w-prose text-base leading-7 text-zinc-400">
          Expandable sections that show one answer at a time. Click a question
          to open it, and click it again to close it.
        </p>
      </header>

      <section aria-labelledby="faq-heading">
        <h2
          id="faq-heading"
          className="mb-5 text-lg font-semibold tracking-tight text-zinc-100"
        >
          Frequently asked questions
        </h2>
        <Accordion faqitems={faqItems} />
      </section>
    </div>
  );
}
