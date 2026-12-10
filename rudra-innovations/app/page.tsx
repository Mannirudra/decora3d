import Hero from "@/components/sections/Hero";
import Work from "@/components/sections/Work";
import Capabilities from "@/components/sections/Capabilities";
import Services from "@/components/sections/Services";
import Industries from "@/components/sections/Industries";
import HydraSense from "@/components/sections/HydraSense";
import Industry40 from "@/components/sections/Industry40";
import AIVision from "@/components/sections/AIVision";
import Projects from "@/components/sections/Projects";
import WhyRudra from "@/components/sections/WhyRudra";
import Process from "@/components/sections/Process";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Work />
      <Services />
      <Capabilities />
      <Industries />
      <HydraSense />
      <Industry40 />
      <AIVision />
      <Projects />
      <WhyRudra />
      <Process />
      <Contact />
    </>
  );
}
