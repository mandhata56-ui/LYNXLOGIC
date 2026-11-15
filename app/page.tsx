import { Hero } from "@/sections/Hero";
import { TrustStrip } from "@/sections/TrustStrip";
import { Manifesto } from "@/sections/Manifesto";
import { Services } from "@/sections/Services";
import { Industries } from "@/sections/Industries";
import { ProofBand } from "@/sections/ProofBand";
import { ClientStories } from "@/sections/ClientStories";
import { WhyUs } from "@/sections/WhyUs";
import { Process } from "@/sections/Process";
import { CallToAction } from "@/sections/CallToAction";

export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <TrustStrip />
      <Manifesto />
      <Services />
      <Industries />
      <ProofBand />
      <ClientStories />
      <WhyUs />
      <Process />
      <CallToAction />
    </main>
  );
}
