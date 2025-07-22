import HomeHero from "./HomeHero.tsx";
import About from "./About.tsx";
import Features from "./Features.tsx";
import TouchOfSriLanka from "./TouchOfSriLanka.tsx";
import Services from "./Services.tsx";

function Home() {
  return (
    <div>
      <HomeHero/>
      <About/>
      <Features/>
      <TouchOfSriLanka/>
      <Services/>
    </div>
  );
}

export default Home;