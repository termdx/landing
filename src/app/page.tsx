import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import CaseStudy from "@/components/CaseStudy";
import Products from "@/components/Products";
import Services from "@/components/Services";
import Checks from "@/components/Checks";
import Pricing from "@/components/Pricing";
import Projects from "@/components/Projects";
import StudioFooter from "@/components/StudioFooter";

export default function Home() {
  return (
    <div className="studio">
      <Nav />
      <main>
        <Hero />
        <Projects />
        <Services />
        <Checks />
        <Pricing />
        <CaseStudy />
        <Products />
      </main>
      <StudioFooter />
    </div>
  );
}
