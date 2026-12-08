// AI and local explanations prefix each line with an emoji (✅ ❌ ⚠️).
// This turns that prefix into a tone so the UI can draw its own marker instead.
const MARKS = [
  { re: /^\s*(\u2705|\u2713)\s*/, tone: "ok" },
  { re: /^\s*(\u274C|\u2717|\u2715)\s*/, tone: "bad" },
  { re: /^\s*\u26A0\uFE0F?\s*/, tone: "warn" },
];

export function splitMark(raw) {
  const text = String(raw ?? "");
  for (const { re, tone } of MARKS) {
    if (re.test(text)) return { tone, text: text.replace(re, "") };
  }
  return { tone: "neutral", text: text.trim() };
}

export function markGlyph(tone) {
  if (tone === "ok") return "\u2713";
  if (tone === "bad") return "\u2715";
  if (tone === "warn") return "!";
  return "\u2013";
}

export function markColor(tone) {
  if (tone === "ok") return "var(--ok)";
  if (tone === "bad") return "var(--bad)";
  if (tone === "warn") return "var(--marigold-text)";
  return "var(--text-2)";
}
