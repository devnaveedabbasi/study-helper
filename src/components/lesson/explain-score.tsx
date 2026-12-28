import { Bar } from "../ui";

function advice(percent: number): string {
  if (percent >= 80) return "Great. You are ready for the quiz.";
  if (percent >= 50) return "Good start. Read the missing points below.";
  return "Read the lesson once more, then try again.";
}

/** The score is counted from the ideas, so it always matches the lists under it. */
export function ExplainScore({ right, total }: { right: number; total: number }) {
  const percent = Math.round((right / total) * 100);
  return (
    <section>
      <h2 className="text-sm text-soft">Your score</h2>
      <p className="mb-3 mt-1 text-4xl font-semibold tabular-nums tracking-tight text-brand">{percent}%</p>
      <Bar value={percent} label="Explanation score" />
      <p className="mt-3">You explained {right} of {total} key ideas. {advice(percent)}</p>
    </section>
  );
}
