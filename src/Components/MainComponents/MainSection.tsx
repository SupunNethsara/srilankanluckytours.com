import HomeHero from "../Home/HomeHero.tsx";
import Navbar from "./Navbar.tsx";
import About from "../Home/About.tsx";

function MainSection() {
    return (
        <div>
          <Navbar/>
            <HomeHero/>
          <About/>
        </div>
    );
}

export default MainSection;