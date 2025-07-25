
import { Routes, Route } from "react-router-dom";
import MainSection from "./Components/MainComponents/MainSection.tsx";
import Home from "./Components/Home/Home.tsx";
import Pakages from "./Components/Pakages/Pakages.tsx";



function App() {
  return (
    <Routes>
      <Route path="/" element={<MainSection />}>
        <Route index element={<Home />} />
        <Route path="pakages" element={<Pakages />} />
      </Route>
    </Routes>
  );
}

export default App;