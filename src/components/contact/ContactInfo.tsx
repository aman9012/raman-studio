import { Eyebrow, Heading, SocialLinks, Text } from "@/components/ui";
import { site } from "@/lib/site";

export default function ContactInfo() {
  const hasDetails = site.email || site.phone || site.location;

  return (
    <div className="lg:sticky lg:top-32 lg:self-start">
      <Eyebrow>Contact</Eyebrow>
      <Heading as="h2">Let&apos;s Talk</Heading>
      <Text size="lg" className="mt-4 max-w-sm">
        Tell us about your day, your brand, or your next shoot — we usually
        reply within 24 hours.
      </Text>

      {hasDetails && (
        <ul className="mt-8 space-y-3 text-sm text-[var(--text-secondary)]">
          {site.email && (
            <li>
              <a href={`mailto:${site.email}`} className="transition-colors hover:text-[var(--accent)]">
                {site.email}
              </a>
            </li>
          )}
          {site.phone && (
            <li>
              <a href={`tel:${site.phone}`} className="transition-colors hover:text-[var(--accent)]">
                {site.phone}
              </a>
            </li>
          )}
          {site.location && <li>{site.location}</li>}
        </ul>
      )}

      <SocialLinks className="mt-8" />
    </div>
  );
}
