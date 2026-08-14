import { Camera, Video, Package, Megaphone, Users } from "lucide-react";

import type { Service } from "@/types/services";

const servicesData: Service[] = [
  {
    number: "01",
    icon: Camera,
    title: ["Wedding", "Photography"],
    description:
      "Capturing your most precious moments with elegance, emotion and artistry — timeless images that tell your unique love story.",
    tags: ["Pre-Wedding", "Candid Moments", "Traditional Events", "Albums"],
  },
  {
    number: "02",
    icon: Video,
    title: ["Wedding", "Videography"],
    description:
      "Cinematic films that move the way your day did. From vows to the last dance, edited into a story you'll watch for decades.",
    tags: ["Cinematic Films", "Same-Day Edits", "Drone Coverage", "Highlight Reels"],
  },
  {
    number: "03",
    icon: Package,
    title: ["Product", "Photography"],
    description:
      "Clean, considered imagery that makes your product the subject — studio precision built for catalogues, campaigns and e-commerce.",
    tags: ["Studio Setups", "E-commerce", "Flat Lay", "360° Spins"],
  },
  {
    number: "04",
    icon: Megaphone,
    title: ["Commercial", "& Ad Shoots"],
    description:
      "Brand-first visuals built for campaigns. We plan, art-direct and shoot creative that's ready for billboards and feeds alike.",
    tags: ["Brand Campaigns", "Lifestyle Ads", "Social Content", "Art Direction"],
  },
  {
    number: "05",
    icon: Users,
    title: ["Portraits", "& Events"],
    description:
      "Portraits, corporate events and private celebrations, photographed with the same care as a wedding day — every gathering deserves it.",
    tags: ["Corporate Events", "Headshots", "Private Parties", "Family Sessions"],
  },
];

export default servicesData;
