import Image from "next/image";

const MARKS = [
  { k: "The vision", v: "Luxury isn’t a luxury here. It’s the baseline he set for the house." },
  { k: "The craft", v: "Twenty years of scent mastery, poured into every extrait and mist." },
  { k: "The city", v: "Toronto’s 416, worn on skin: the 6ix, signed in every bottle." },
];

/** The founder, on bone: portrait left, story right. */
export function The416Feature({ founderSrc }: { founderSrc?: string | null }) {
  return (
    <section aria-labelledby="founder-title" className="bg-background text-foreground">
      <div className="mx-auto grid max-w-[88rem] items-center gap-10 px-5 py-14 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-16 md:px-16 md:py-20">
        {founderSrc && (
          <figure>
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src={founderSrc}
                alt="Dwayne Nathaniel Wright, Founder & CEO of Fresh & Famous"
                fill
                sizes="(max-width: 768px) 100vw, 32rem"
                className="object-cover object-[28%_center]"
              />
            </div>
            <figcaption className="mt-3 font-body text-micro text-secondary">Dwayne Nathaniel Wright, Founder &amp; CEO</figcaption>
          </figure>
        )}
        <div>
          <h2 id="founder-title" className="max-w-[14ch] font-display text-[clamp(2.5rem,5.5vw,4.5rem)] leading-[0.98] tracking-[-0.02em]">
            The man behind the house.
          </h2>
          <p className="mt-6 max-w-[56ch] font-body text-base leading-relaxed text-secondary md:text-lg">
            Dwayne Nathaniel Wright built Fresh &amp; Famous from Toronto: twenty years of scent mastery, decanted into a
            house that treats luxury as the baseline, not the exception. 6ES is his signature: the city, worn on skin.
          </p>
          <dl className="mt-8 max-w-[44rem] border-b border-ink/15">
            {MARKS.map((m) => (
              <div key={m.k} className="grid gap-1 border-t border-ink/15 py-4 sm:grid-cols-[10rem_minmax(0,1fr)]">
                <dt className="font-display text-xl leading-tight font-medium">{m.k}</dt>
                <dd className="font-body text-base leading-relaxed text-secondary">{m.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
