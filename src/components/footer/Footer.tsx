import { Container, Section, SocialLinks } from "@/components/ui";

import FooterBottom from "./FooterBottom";
import FooterBrand, { FooterBrandDescription } from "./FooterBrand";
import FooterContact from "./FooterContact";
import FooterLinks from "./FooterLinks";

export default function Footer() {
  return (
    <Section
      id="footer"
      withPadding={false}
      className="scroll-mt-32 bg-[var(--text-primary)] pb-8 pt-20 lg:pt-28"
    >
      <Container>
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <FooterBrand />
            <FooterBrandDescription />
            <SocialLinks className="mt-6 text-white/60" />
          </div>

          <FooterLinks />
          <FooterContact />

          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-white/40">
              Studio Hours
            </p>
            <p className="mt-6 text-sm leading-relaxed text-white/70">
              Mon – Sat, 10am – 7pm
              <br />
              Shoots by appointment, any day.
            </p>
          </div>
        </div>

        <div className="mt-16">
          <FooterBottom />
        </div>
      </Container>
    </Section>
  );
}
