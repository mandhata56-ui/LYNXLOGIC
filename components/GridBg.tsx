/**
 * Fine grid texture behind the Premise, proof band and CTA blocks. Drawn with
 * CSS gradients so the lines stay 1px at any block width.
 */
export function GridBg({
  color,
  opacity,
  size = 64,
}: {
  color: string;
  opacity: number;
  size?: number;
}) {
  return (
    <div
      aria-hidden="true"
      className="h-full w-full"
      style={{
        opacity,
        backgroundImage: `linear-gradient(${color} 1px, transparent 1px), linear-gradient(90deg, ${color} 1px, transparent 1px)`,
        backgroundSize: `${size}px ${size}px`,
      }}
    />
  );
}
