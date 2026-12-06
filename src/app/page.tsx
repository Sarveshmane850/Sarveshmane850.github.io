import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Cursor } from "@/components/Cursor";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Journey } from "@/components/Journey";
import { Loader } from "@/components/Loader";
import { Marquee } from "@/components/Marquee";
import { MotionProvider } from "@/components/MotionProvider";
import { Nav } from "@/components/Nav";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";
import { SmoothScroll } from "@/components/SmoothScroll";
import { TwoSides } from "@/components/TwoSides";

export default function Home() {
  return (
    <MotionProvider>
      <SmoothScroll />
      <Loader />
      <Cursor />
      <Nav />
      <main id="main">
        <Hero />
        <Marquee />
        <About />
        <TwoSides />
        <Skills />
        <Projects />
        <Journey />
        <Contact />
      </main>
      <Footer />
    </MotionProvider>
  );
}
