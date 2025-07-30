import Navbar from "./Navbar.tsx";
import { Outlet } from "react-router-dom";
import { useState , useEffect } from "react";
import Preloader from "./Preloader.tsx";

function MainSection() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);
  return (
    <div>
      {loading && <Preloader />}
      <Navbar />
      <div className="w-full h-auto">
        <Outlet/>
      </div>
    </div>
  );
}

export default MainSection;
