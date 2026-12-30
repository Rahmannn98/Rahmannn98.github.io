// Each stroke keeps its final geometry. Split pen lifts so short lines
// can start before the previous stroke slows to a stop.
export function strokes(d: string, start: number, duration: number, stagger = 85) {
  return d.split(/(?=M)/).map((part, i) => (
    <path key={part} d={part} pathLength={1}
      style={{ animationDelay: `${start + i * stagger}ms`, animationDuration: `${duration}ms` }} />
  ));
}
