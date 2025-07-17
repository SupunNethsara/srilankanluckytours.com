import HomeHero from "../Home/HomeHero.tsx";
import Navbar from "./Navbar.tsx";

function MainSection() {
    return (
        <div>
          <Navbar/>
            <HomeHero/>
        </div>
    );
}

export default MainSection;