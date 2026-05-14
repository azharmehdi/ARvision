const steps = [
  "Select product",
  "Choose color",
  "Tap View in your room",
  "Move phone to detect surface",
  "Place and adjust product",
];

export function ARInstructions() {
  return (
    <section aria-labelledby="instructions-title" id="instructions">
      <div className="mb-4">
        <p className="text-sm font-semibold uppercase tracking-wide text-emerald-700">
          Guided preview
        </p>
        <h2 className="text-2xl font-semibold text-stone-950" id="instructions-title">
          How to preview in AR
        </h2>
      </div>
      <ol className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {steps.map((step, index) => (
          <li
            className="flex min-h-20 items-center gap-3 rounded-lg border border-stone-200 bg-white p-4 shadow-sm"
            key={step}
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-sm font-bold text-emerald-800">
              {index + 1}
            </span>
            <span className="text-sm font-semibold leading-5 text-stone-800">{step}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
