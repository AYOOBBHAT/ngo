import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { FeaturedService } from "@/components/FeaturedService";
import { TrustStrip } from "@/components/TrustStrip";
import { About } from "@/components/About";
import { Healthcare } from "@/components/Healthcare";
import { ChildEducation } from "@/components/ChildEducation";
import { FamilyDisability } from "@/components/FamilyDisability";
import { MarriageAssistance } from "@/components/MarriageAssistance";
import { Impact } from "@/components/Impact";
import { GetSupport } from "@/components/GetSupport";
import { DonateCTA } from "@/components/DonateCTA";
import { GetInvolved } from "@/components/GetInvolved";
import { Transparency } from "@/components/Transparency";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Services />
        <FeaturedService />
        <TrustStrip />
        <About />
        <Healthcare />
        <ChildEducation />
        <FamilyDisability />
        <MarriageAssistance />
        <Impact />
        <GetSupport />
        <DonateCTA />
        <GetInvolved />
        <Transparency />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
