import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Biography from "@/components/Biography";
import Chapters from "@/components/Chapters";
import Characters from "@/components/Characters";
import Themes from "@/components/Themes";
import Impact from "@/components/Impact";
import Ending from "@/components/Ending";
import MusicToggle from "@/components/MusicToggle";

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <Biography />
      <Chapters />
      <Characters />
      <Themes />
      <Impact />
      <Ending />
      <MusicToggle />
    </main>
  );
}
