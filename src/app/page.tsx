import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { TrustStrip } from "@/components/TrustStrip";
import { About } from "@/components/About";
import { Purpose } from "@/components/Purpose";
import { Healthcare } from "@/components/Healthcare";
import { Impact } from "@/components/Impact";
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
        <TrustStrip />
        <About />
        <Purpose />
        <Healthcare />
        <Impact />
        <GetInvolved />
        <Transparency />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
