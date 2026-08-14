import Section from "@/components/ui/layout/Section";

import HeroBackground from "./HeroBackground";
import HeroOverlay from "./HeroOverlay";
import HeroContent from "./HeroContent";
import HeroBookingCard from "./HeroBookingCard";
import ScrollIndicator from "./ScrollIndicator";

export default function Hero() {
  return (
    <Section
      id="hero"
      withPadding={false}
      className="relative h-screen overflow-hidden"
    >
      {/* Background */}
      <HeroBackground />

      {/* Dark Overlay */}
      <HeroOverlay />

      {/* Hero Content */}
      <HeroContent />

      {/* Booking Card */}
      <HeroBookingCard />

      {/* Scroll Indicator */}
      <ScrollIndicator />
    </Section>
  );
}