/** Bolds the figures in a sentence ("by 40%", "1M+ events") so results scan. */
const FIGURE = /(\d[\d.,]*(?:[KM]\+?|%\+?|\+))/;

export function MetricText({ children }: { children: string }) {
  return children.split(FIGURE).map((part, index) =>
    index % 2 ? (
      <strong key={index} className="font-bold text-foreground">
        {part}
      </strong>
    ) : (
      part
    ),
  );
}
