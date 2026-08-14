import type { LucideIcon } from "lucide-react";

export interface Service {
  number: string;
  icon: LucideIcon;
  title: [string, string];
  description: string;
  tags: string[];
}
