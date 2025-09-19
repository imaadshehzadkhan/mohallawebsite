import Hero from "@/components/Hero";
import About from "@/components/About";
import MethodologySection from "@/components/MethodologySection";
import Center from "@/components/Center";
import Milestones from "@/components/Milestones";
import Donate from "@/components/Donate";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      {/* <About /> */}
      <MethodologySection />
      {/* <Center /> */}
      <Milestones />
      <Donate />
      <Contact />
    </>
  );
}
