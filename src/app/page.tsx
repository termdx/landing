import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import CaseStudy from "@/components/CaseStudy";
import Products from "@/components/Products";
import Services from "@/components/Services";
import Projects from "@/components/Projects";
import StudioFooter from "@/components/StudioFooter";

export default function Home() {
  return (
    <div className="studio">
      <Nav />
      <main>
        <Hero />
        <Projects />
        <CaseStudy />
        <Services />
        <Products />
      </main>
      <StudioFooter />
    </div>
  );
}
