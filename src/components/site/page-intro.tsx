import Image from "next/image";

/** Interior-page masthead. Padded to clear the fixed header; dark by default. */
export function PageIntro({
  title,
  lede,
  backgroundSrc,
  backgroundAlt = "",
}: {
  title: React.ReactNode;
  lede?: React.ReactNode;
  /** Optional photograph on the right half (behind the copy on phones). */
  backgroundSrc?: string | null;
  backgroundAlt?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-foreground text-background">
      {backgroundSrc && (
        <div className="absolute inset-0 lg:left-[32%]">
          <Image src={backgroundSrc} alt={backgroundAlt} fill priority sizes="100vw" className="object-cover" />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-foreground via-foreground/75 to-foreground/40 lg:bg-gradient-to-r lg:via-foreground/40 lg:to-transparent"
          />
        </div>
      )}
      <div className="relative mx-auto max-w-[88rem] px-5 pt-32 pb-12 md:px-16 md:pt-40 md:pb-16">
        <h1 className="max-w-[18ch] font-display text-[clamp(2.75rem,7vw,5rem)] leading-[0.98] tracking-[-0.02em]">{title}</h1>
        {lede && <p className="mt-6 max-w-[52ch] font-body text-base leading-relaxed text-background/80 md:text-lg">{lede}</p>}
      </div>
    </section>
  );
}
