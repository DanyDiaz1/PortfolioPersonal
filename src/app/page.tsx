import { Hero } from "@/components/hero";
import { ProjectsSection } from "@/components/projects/projects-section";
import { TechStack } from "@/components/tech-stack";
import { ContactForm } from "@/components/contact-form";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <main className="bg-slate-950 min-h-screen text-slate-200">
      <Hero />
      <ProjectsSection />
      <TechStack />
      <ContactForm />
      <Footer />
    </main>
  );
}
