/** Completion badge; pass delay to stagger the bounce-in. */
export default function Badge({
  emoji,
  label,
  delay = 0,
}: {
  emoji: string;
  label: string;
  delay?: number;
}) {
  return (
    <div className="badge-card" style={{ animationDelay: `${delay}ms` }}>
      <div className="badge-emoji" aria-hidden="true">
        {emoji}
      </div>
      <div className="badge-label">{label}</div>
    </div>
  );
}
