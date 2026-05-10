import { resolveSectorPresentation } from "@/domain/sectors";

type InstitutionSectorInput = {
  iconKey?: string | null;
  institutionType?: string | null;
  name?: string | null;
  sectorFocus?: string | null;
};

const iconKeyToSectorSlug: Record<string, string> = {
  academy: "private-schools",
  flask: "research-institutions",
  "graduation-cap": "universities-he",
  "hand-heart": "foundations-ngos",
  landmark: "moe",
  "monitor-book": "edtech-providers",
  school: "public-schools",
  shield: "private-schools",
};

const institutionTypeToSectorSlug: Record<string, string> = {
  edtech: "edtech-providers",
  foundation: "foundations-ngos",
  government: "moe",
  research: "research-institutions",
  school: "public-schools",
  university: "universities-he",
};

function resolveInstitutionSectorSlug({
  iconKey,
  institutionType,
  name,
  sectorFocus,
}: InstitutionSectorInput) {
  const normalizedIconKey = iconKey?.trim().toLowerCase();

  if (normalizedIconKey && iconKeyToSectorSlug[normalizedIconKey]) {
    return iconKeyToSectorSlug[normalizedIconKey];
  }

  const normalizedType = institutionType?.trim().toLowerCase();

  if (normalizedType && institutionTypeToSectorSlug[normalizedType]) {
    return institutionTypeToSectorSlug[normalizedType];
  }

  const searchableText = `${name ?? ""} ${sectorFocus ?? ""}`.toLowerCase();

  if (searchableText.includes("private")) {
    return "private-schools";
  }

  if (searchableText.includes("public") || searchableText.includes("k-12")) {
    return "public-schools";
  }

  if (searchableText.includes("university") || searchableText.includes("higher education")) {
    return "universities-he";
  }

  if (searchableText.includes("research")) {
    return "research-institutions";
  }

  if (searchableText.includes("edtech") || searchableText.includes("digital learning")) {
    return "edtech-providers";
  }

  if (searchableText.includes("foundation") || searchableText.includes("literacy")) {
    return "foundations-ngos";
  }

  return "moe";
}

export function resolveInstitutionSectorPresentation(input: InstitutionSectorInput) {
  const sectorSlug = resolveInstitutionSectorSlug(input);

  return {
    sectorSlug,
    ...resolveSectorPresentation(input.name, sectorSlug),
  };
}
