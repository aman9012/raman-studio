import { Plus } from "lucide-react";

import type { FAQItem } from "@/types/faq";

interface FAQAccordionItemProps {
  item: FAQItem;
  isOpen: boolean;
  onToggle: () => void;
}

export default function FAQAccordionItem({
  item,
  isOpen,
  onToggle,
}: FAQAccordionItemProps) {
  return (
    <div className="border-b border-[var(--border)]">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="flex w-full items-center justify-between gap-6 py-6 text-left"
      >
        <span className="text-lg text-[var(--text-primary)] sm:text-xl">
          {item.question}
        </span>
        <span
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300"
          style={{
            transform: isOpen ? "rotate(45deg)" : "rotate(0deg)",
            borderColor: isOpen ? "var(--accent)" : "var(--border)",
            color: isOpen ? "var(--accent)" : "var(--text-secondary)",
          }}
        >
          <Plus size={16} strokeWidth={1.5} />
        </span>
      </button>

      <div
        className="grid transition-[grid-template-rows] duration-400 ease-out"
        style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
      >
        <div className="overflow-hidden">
          <p className="max-w-2xl pb-6 pr-12 text-[var(--text-secondary)]">
            {item.answer}
          </p>
        </div>
      </div>
    </div>
  );
}
