import HomeHero from "./HomeHero.tsx";
import About from "./About.tsx";
import Features from "./Features.tsx";
import TouchOfSriLanka from "./TouchOfSriLanka.tsx";
import Services from "./Services.tsx";
import TopDestinations from "./TopDestinations.tsx";

function Home() {
  return (
    <div>
      <HomeHero/>
      <About/>
      <Features/>
      <TouchOfSriLanka/>
      <Services/>
        <TopDestinations/>
    </div>
  );
}

export default Home;