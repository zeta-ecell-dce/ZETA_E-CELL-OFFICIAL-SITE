import { createFileRoute } from "@tanstack/react-router";
import { BackgroundFX } from "@/components/zeta/BackgroundFX";
import { Nav } from "@/components/zeta/Nav";
import { Hero } from "@/components/zeta/Hero";
import { About } from "@/components/zeta/About";
import { Vision } from "@/components/zeta/Vision";
import { Mission } from "@/components/zeta/Mission";
import { Leadership } from "@/components/zeta/Leadership";
import { TeamWall } from "@/components/zeta/TeamWall";
import { JoinForm } from "@/components/zeta/JoinForm";
import { Footer } from "@/components/zeta/Footer";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-background text-silver">
      <BackgroundFX />
      <Nav />
      <Hero />
      <About />
      <Vision />
      <Mission />
      <Leadership />
      <TeamWall />
      <JoinForm />
      <Footer />
    </main>
  );
}
