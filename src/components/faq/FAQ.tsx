"use client";

import { useState } from "react";
import { motion } from "framer-motion";

import { Container, Eyebrow, Heading, Section, Text } from "@/components/ui";
import PrimaryButton from "@/components/ui/buttons/PrimaryButton";
import { fadeUp, VIEWPORT } from "@/lib/animations";

import FAQAccordionItem from "./FAQAccordionItem";
import faqData from "./faqData";

export default function FAQ() {
  const [openId, setOpenId] = useState<string | null>(faqData[0]?.id ?? null);

  return (
    <Section id="faq" className="scroll-mt-32 bg-[var(--background)]">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,360px)_1fr] lg:gap-20">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT}
            className="lg:sticky lg:top-32 lg:self-start"
          >
            <Eyebrow>FAQ</Eyebrow>
            <Heading as="h2">Good to Know</Heading>
            <Text size="lg" className="mt-4 max-w-sm">
              The questions we hear most, answered plainly. Anything else on
              your mind, we're one message away.
            </Text>

            <PrimaryButton href="#contact" className="mt-8">
              Ask a Question
            </PrimaryButton>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT}
            className="border-t border-[var(--border)]"
          >
            {faqData.map((item) => (
              <FAQAccordionItem
                key={item.id}
                item={item}
                isOpen={openId === item.id}
                onToggle={() =>
                  setOpenId((current) => (current === item.id ? null : item.id))
                }
              />
            ))}
          </motion.div>
        </div>
      </Container>
    </Section>
  );
}
