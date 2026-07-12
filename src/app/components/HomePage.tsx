import { Navbar } from "./home/Navbar";
import { Hero } from "./home/Hero";
import { Highlights, ValueText, WhyMasterclass, CtaBanner } from "./home/Sections";
import { Testimonials } from "./home/Testimonials";
import { Faq } from "./home/Faq";
import { Footer } from "./home/Footer";

export function HomePage() {
  return (
    <div className="w-full overflow-x-hidden bg-[#0d0d12]">
      <Navbar />
      <main>
        <Hero />
        <Highlights />
        <ValueText />
        <WhyMasterclass />
        <Testimonials />
        <Faq />
        <CtaBanner />
      </main>
      <Footer />
    </div>
  );
}
