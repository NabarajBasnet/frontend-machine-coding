"use client";

import { FaqItems } from "@/types/accordion";
import { useState } from "react";
import { ChevronDown } from "lucide-react";

interface AccordionProps {
  faqitems: FaqItems[];
}

export default function Accordion({ faqitems }: AccordionProps) {
  const [openedItem, setOpenedItem] = useState<number | null>(null);

  return (
    <div className="w-full max-w-5xl divide-y divide-zinc-800 overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/60 shadow-lg shadow-black/20">
      {faqitems.map((item) => (
        <div
          key={item.id}
          className={`transition-colors ${openedItem === item.id ? "bg-zinc-800/40" : ""}`}
        >
          <button
            onClick={() =>
              setOpenedItem(openedItem === item.id ? null : item.id)
            }
            className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left text-sm font-medium text-zinc-100 transition-colors hover:bg-zinc-800/60 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-indigo-500 sm:text-base"
          >
            {item.question}
            <ChevronDown
              className={`transition-transform ${item.id === openedItem ? "rotate-180 text-blue-500" : ""}`}
            />
          </button>
          {openedItem === item.id && (
            <p className="px-5 py-4 text-sm leading-relaxed text-zinc-400">
              {item.answer}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}
