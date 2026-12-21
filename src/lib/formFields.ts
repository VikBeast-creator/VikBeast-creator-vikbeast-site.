// The website forms save details as lines inside the message, e.g. "Goal: Lose fat".
// This reads one of those lines back out for the Admin pages.
export function formField(message: string | null | undefined, label: string): string {
  if (!message) return "";
  const escaped = label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const m = message.match(new RegExp(`^${escaped}:\\s*(.+)$`, "im"));
  const value = m?.[1]?.trim() ?? "";
  return value.toLowerCase() === "not given" ? "" : value;
}

// "30 y · 175 cm · 80 kg" (only the parts that exist)
export function bodySummary(message: string | null | undefined): string {
  const age = formField(message, "Age");
  const height = formField(message, "Height");
  const weight = formField(message, "Weight");
  return [age && `${age} y`, height, weight].filter(Boolean).join(" · ");
}
