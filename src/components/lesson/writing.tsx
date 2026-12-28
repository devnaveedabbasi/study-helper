export function Writing({ number }: { number: number }) {
  return (
    <div role="status">
      <p className="font-medium">Writing lesson {number}…</p>
      <p className="mt-1 text-sm text-soft">This can take up to a minute.</p>
      <div aria-hidden className="mt-8 animate-pulse space-y-4">
        <div className="h-8 w-2/3 rounded bg-line" />
        {["w-full", "w-11/12", "w-4/5", "w-full", "w-3/5"].map((w, i) => (
          <div key={i} className={`h-4 rounded bg-line ${w}`} />
        ))}
        <div className="h-40 rounded-lg bg-line" />
      </div>
    </div>
  );
}
