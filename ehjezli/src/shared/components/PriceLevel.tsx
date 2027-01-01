interface PriceLevelProps {
  level: 1 | 2 | 3 | 4;
}

export function PriceLevel({ level }: PriceLevelProps) {
  return (
    <span className="smallBold shrink-0 tracking-widest" dir="ltr">
      <span className="text-primary">{'$'.repeat(level)}</span>
      <span className="text-border">{'$'.repeat(4 - level)}</span>
    </span>
  );
}
