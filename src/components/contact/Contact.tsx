import { Container, Section } from "@/components/ui";

import ContactForm from "./ContactForm";
import ContactInfo from "./ContactInfo";

export default function Contact() {
  return (
    <Section id="contact" className="scroll-mt-32 bg-[var(--background)]">
      <Container>
        <div className="grid gap-16 lg:grid-cols-[minmax(0,360px)_1fr] lg:gap-20">
          <ContactInfo />
          <ContactForm />
        </div>
      </Container>
    </Section>
  );
}
