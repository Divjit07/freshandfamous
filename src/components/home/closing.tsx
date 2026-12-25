import { NewsletterForm } from "@/components/site/newsletter-form";

export function Closing() {
  return (
    <section aria-labelledby="closing-title" className="bg-background text-ink">
      <div className="mx-auto grid max-w-[88rem] gap-10 px-5 py-14 md:px-16 md:py-20 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-24">
        <div>
          <h2 id="closing-title" className="max-w-[15ch] font-display text-[clamp(2.5rem,6vw,4.5rem)] leading-[0.98] tracking-[-0.02em]">
            Born in Toronto. Built for the world.
          </h2>
          <p className="mt-6 max-w-[42ch] font-body text-base leading-relaxed text-secondary">
            New releases, restocks and the occasional letter from the house. No noise. This is a quiet list.
          </p>
        </div>
        <NewsletterForm />
      </div>
    </section>
  );
}
