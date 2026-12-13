
import Hero from "@/components/sections/Hero";
import SelectedWork from "@/components/sections/SelectedWork";
import PointOfView from "@/components/sections/PointOfView";
import Services from "@/components/sections/Services";
import About from "@/components/sections/About";
import Process from "@/components/sections/Process";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <main>
      <Hero />
      <SelectedWork />
      <PointOfView />
      <Services />
      <About />
      <Process />
      <Contact />
    </main>
  );
}
