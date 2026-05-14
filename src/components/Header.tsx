export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-stone-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex min-h-16 w-full max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <a
          className="rounded-md text-xl font-semibold tracking-normal text-stone-950 outline-none transition focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-4"
          href="#preview"
        >
          RealAR
        </a>
        <nav aria-label="Primary navigation" className="hidden items-center gap-6 text-sm font-medium text-stone-600 sm:flex">
          <a className="rounded-md outline-none transition hover:text-stone-950 focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-4" href="#products">
            Products
          </a>
          <a className="rounded-md outline-none transition hover:text-stone-950 focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-4" href="#instructions">
            How it works
          </a>
          <a className="rounded-md outline-none transition hover:text-stone-950 focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-4" href="#limits">
            AR limits
          </a>
        </nav>
        <a
          className="inline-flex min-h-11 items-center justify-center rounded-full bg-stone-950 px-4 text-sm font-semibold text-white shadow-sm outline-none transition hover:bg-stone-800 focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-4"
          href="#preview"
        >
          Try preview
        </a>
      </div>
    </header>
  );
}
