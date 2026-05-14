import { Header } from "@/components/Header";
import { PreviewExperience } from "@/components/PreviewExperience";

export default function Home() {
  return (
    <>
      <Header />
      <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <section className="mb-6 grid gap-4 lg:grid-cols-[minmax(0,0.75fr)_minmax(280px,0.25fr)] lg:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-emerald-700">
              Web AR furniture preview
            </p>
            <h1 className="mt-2 max-w-3xl text-4xl font-semibold leading-tight text-stone-950 sm:text-5xl">
              Browser-based AR previews for home products
            </h1>
          </div>
          <p className="text-base leading-7 text-stone-600">
            Preview furniture in 3D, choose a variant, then launch AR on supported
            mobile devices. This demo is frontend-only and uses realistic browser
            AR limitations.
          </p>
        </section>
        <PreviewExperience />
      </main>
    </>
  );
}
