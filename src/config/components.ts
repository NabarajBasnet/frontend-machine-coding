import type { ComponentType } from "react";
import { AccordionIcon, type IconProps } from "@/components/icons";

export type ComponentEntry = {
  name: string;
  href: string;
  description: string;
  icon: ComponentType<IconProps>;
};

export const components: ComponentEntry[] = [
  {
    name: "Accordion",
    href: "/components/accordion",
    description: "Expandable sections that show and hide content.",
    icon: AccordionIcon,
  },
];
