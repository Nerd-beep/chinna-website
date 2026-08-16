const map = {
  blue: "bg-brand-blue",
  pink: "bg-brand-pink",
  orange: "bg-brand-orange",
  purple: "bg-brand-purple",
  green: "bg-brand-green",
  yellow: "bg-brand-yellow",
} as const;

export function StrategyDots({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 ${className}`} aria-hidden>
      <span className="size-2 rounded-full bg-brand-blue" />
      <span className="size-2 rounded-full bg-brand-pink" />
      <span className="size-2.5 rounded-full bg-brand-orange" />
      <span className="size-2 rounded-full bg-brand-purple" />
      <span className="size-2 rounded-full bg-brand-green" />
    </span>
  );
}

export function ThemeDot({ color }: { color: keyof typeof map }) {
  return <span className={`inline-block size-2.5 rounded-full ${map[color]}`} aria-hidden />;
}
