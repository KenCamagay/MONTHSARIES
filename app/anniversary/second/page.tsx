import SiteShell from "../../components/SiteShell";

export default function SecondAnniversaryPage() {
  return (
    <SiteShell>
      <section className="mx-auto max-w-5xl px-6 py-12 sm:px-8 lg:px-12">
        <div className="glass rounded-[2rem] p-8 sm:p-10 lg:p-12">
          <p className="text-sm uppercase tracking-[0.35em] text-rose-200/65">
            2nd Anniversary
          </p>

          <h1 className="mt-4 font-serif text-5xl text-white sm:text-6xl">
            Love that kept growing
          </h1>

          <div className="mt-10 space-y-7 text-[15px] leading-8 text-rose-50/84 sm:text-[17px] sm:leading-9">
            <p>[Paste your 2nd anniversary letter here]</p>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}