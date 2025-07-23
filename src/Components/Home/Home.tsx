import HomeHero from "./HomeHero.tsx";
import About from "./About.tsx";
import Features from "./Features.tsx";
import TouchOfSriLanka from "./TouchOfSriLanka.tsx";
import Services from "./Services.tsx";
import TopDestinations from "./TopDestinations.tsx";
import AboutUs from "./AboutUs.tsx";

function Home() {
  return (
    <div>
      <HomeHero />
      <About />
      <Features />
      <TouchOfSriLanka />
      <Services />
      <TopDestinations />
      <AboutUs />
    </div>
  );
}

export default Home;
