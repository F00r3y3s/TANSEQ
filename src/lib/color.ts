function normalizeHex(value: string) {
  const trimmed = value.trim().replace(/^#/, "");

  if (trimmed.length === 3) {
    return trimmed
      .split("")
      .map((part) => `${part}${part}`)
      .join("");
  }

  return trimmed;
}

export function withAlpha(hex: string, alpha: number) {
  const normalized = normalizeHex(hex);
  const red = Number.parseInt(normalized.slice(0, 2), 16);
  const green = Number.parseInt(normalized.slice(2, 4), 16);
  const blue = Number.parseInt(normalized.slice(4, 6), 16);

  if ([red, green, blue].some((value) => Number.isNaN(value))) {
    return hex;
  }

  return `rgba(${red}, ${green}, ${blue}, ${alpha})`;
}
