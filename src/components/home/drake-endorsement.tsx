import Image from "next/image";
import Link from "next/link";

export function DrakeEndorsement() {
  return (
    <section aria-labelledby="endorsement-title" className="border-t border-white/10 bg-foreground text-background">
      <div className="mx-auto grid max-w-[88rem] items-center gap-10 px-5 py-14 md:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] md:gap-16 md:px-16 md:py-20">
        <div>
          <h2 id="endorsement-title" className="max-w-[14ch] font-display text-[clamp(2.5rem,6vw,5rem)] leading-[0.98] tracking-[-0.02em]">
            &ldquo;Hurry up and buy 6ES&hellip;cologniiiiiii&rdquo;
          </h2>
          <p className="mt-6 font-body text-base text-background/75">champagnepapi (Drake), verified Instagram comment</p>
          <Link href="/famous" className="mt-4 inline-flex min-h-11 items-center font-body text-micro font-medium text-accent underline-offset-4 hover:underline">
            See the full story
          </Link>
        </div>
        <Image
          src="/celebrity/drake-comment.jpg"
          alt="Drake's verified comment: Hurry up and buy 6ES...cologniiiiiii"
          width={380}
          height={494}
          sizes="26rem"
          className="aspect-[5/2] h-auto w-full max-w-[26rem] object-cover object-[50%_62%]"
        />
      </div>
    </section>
  );
}
