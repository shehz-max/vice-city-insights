/**
 * Status is a WORD in a neutral grey chip, never colour alone.
 * Confirmed is signal green text, Rumour is signal amber text,
 * Reported stays muted grey. Signals are text only, never fills,
 * never large areas, always with the word spelled out.
 */
export default function Badge({ status }: { status: "Confirmed" | "Reported" | "Rumour" }) {
  const color =
    status === "Confirmed"
      ? "text-signal-green"
      : status === "Rumour"
        ? "text-signal-amber"
        : "text-muted";
  return (
    <span className={`label inline-flex items-center rounded-full border border-line bg-surface px-3 py-1 ${color}`}>
      {status}
    </span>
  );
}
