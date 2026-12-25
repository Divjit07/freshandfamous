import type { Metadata } from "next";
import { OfferHero } from "@/components/home/offer-hero";
import { ShopTheHouse } from "@/components/home/shop-the-house";
import { The416Feature } from "@/components/home/the-416-feature";
import { MrFreshBand } from "@/components/home/mr-fresh-band";
import { Closing } from "@/components/home/closing";
import { DrakeEndorsement } from "@/components/home/drake-endorsement";
import { findAsset } from "@/lib/assets";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  const founderSrc = findAsset("the-416/founder");
  const offerSrc = findAsset("celebrity/famous-hero-bg");
  const saleSrc = findAsset("hero/christmas-6es");

  return (
    <>
      {/* Sell first: the offer, then the whole range, then proof, then the story. */}
      <OfferHero image={offerSrc} saleImage={saleSrc} />
      <ShopTheHouse />
      <DrakeEndorsement />
      <The416Feature founderSrc={founderSrc} />
      <MrFreshBand />
      <Closing />
    </>
  );
}
