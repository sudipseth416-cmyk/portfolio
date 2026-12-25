import WavingPortfolioLanding from "@/components/ui/waving-portfolio-landing";
import LightwellCaseOrbit from "@/components/ui/lightwell-case-orbit";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      {/* Poster Landing Intro Section */}
      <section id="home" className="relative z-10 w-full">
        <WavingPortfolioLanding
          name="Sudip Seth"
          year="2026"
          roles={["Full-Stack Developer", "AI Enthusiast"]}
          lettersLeft={["P", "F"]}
          giantLetter="O"
          lettersRight={["RT", "LIO"]}
          title="Sudip Seth — Portfolio"
          signature="SU/DIP"
          greeting="Hi there!"
        />
      </section>

      {/* Portfolio Orbit Sections */}
      <section id="showcase" className="relative z-10 w-full">
        <LightwellCaseOrbit
          name="Sudip Seth"
          subtitle="Full-Stack Developer & AI Enthusiast"
          email="sudipseth416@gmail.com"
          defaultTheme="dark"
          height="100svh"
        />
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}
