import { statusTone } from "../utils/format";
export default function Badge({ value, tone }) {
  if (value === undefined || value === null || value === "")
    return <span className="text-ink-300"> </span>;
  return (
    <span className={`pill pill-${tone || statusTone(value)}`}>
      {String(value)}
    </span>
  );
}
