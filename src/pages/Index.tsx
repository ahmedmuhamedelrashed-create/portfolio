import { ThemeToggle } from "@/components/ThemeToggle";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { TechGalaxy } from "@/components/TechGalaxy";
import { Experience } from "@/components/Experience";
import { Projects } from "@/components/Projects";
import { ClientWebsites } from "@/components/ClientWebsites";
import { Education } from "@/components/Education";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <ThemeToggle />
      <Hero />
      <About />
      <TechGalaxy />
      <Experience />
      <Projects />
      <ClientWebsites />
      <Education />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;
