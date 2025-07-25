import Navbar from "./Navbar.tsx";
import { Outlet } from "react-router-dom";

function MainSection() {
  return (
    <div>
      <Navbar />
      <div className="w-full h-auto">
        <Outlet/>
      </div>
    </div>
  );
}

export default MainSection;
