import type { RequiredSectorName } from "@/domain/contracts";

export type SectorSeed = {
  description: string;
  displayOrder: number;
  iconKey: string;
  isVisible: boolean;
  name: RequiredSectorName;
  slug: string;
};

export const sectorSeeds: readonly SectorSeed[] = [
  {
    description: "MoE national directives, policy challenges, and federal education initiatives.",
    displayOrder: 1,
    iconKey: "ministry",
    isVisible: true,
    name: "Ministry of Education",
    slug: "moe",
  },
  {
    description: "Government school operational challenges, principal directives, and public K-12 innovation.",
    displayOrder: 2,
    iconKey: "public-schools",
    isVisible: true,
    name: "Public Schools (K-12)",
    slug: "public-schools",
  },
  {
    description: "Private school operators, curriculum innovation, and private K-12 institutional growth.",
    displayOrder: 3,
    iconKey: "private-schools",
    isVisible: true,
    name: "Private Schools (K-12)",
    slug: "private-schools",
  },
  {
    description: "University research, campus operations, student success, and higher education policy.",
    displayOrder: 4,
    iconKey: "universities",
    isVisible: true,
    name: "Universities & HE",
    slug: "universities-he",
  },
  {
    description: "Inter-disciplinary research, innovation labs, and national research center challenges.",
    displayOrder: 5,
    iconKey: "research",
    isVisible: true,
    name: "Research Institutions",
    slug: "research-institutions",
  },
  {
    description: "Digital learning platforms, content providers, and technology-driven education solutions.",
    displayOrder: 6,
    iconKey: "edtech",
    isVisible: true,
    name: "EdTech Providers",
    slug: "edtech-providers",
  },
  {
    description: "Education-focused non-profit entities, scholarship funds, and community learning initiatives.",
    displayOrder: 7,
    iconKey: "foundations",
    isVisible: true,
    name: "Foundations & NGOs",
    slug: "foundations-ngos",
  },
] as const;
