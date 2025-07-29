
import { Routes, Route } from "react-router-dom";
import MainSection from "./Components/MainComponents/MainSection.tsx";
import Home from "./Components/Home/Home.tsx";
import Pakages from "./Components/Pakages/Pakages.tsx";
import GallerySection from "./Components/Gallery/GalleySection.tsx";
import ContactJourney from "./Components/Contact/ContactJourney.tsx";
import AnuradapuraDayTours from "./Components/Pakages/Components/AnuradapuraDayTours.tsx";
import TwelveDays from "./Components/Pakages/Components/TwelveDays.tsx";
import FiveDays from "./Components/Pakages/Components/FiveDays.tsx";



function App() {
  return (
    <Routes>
      <Route path="/" element={<MainSection />}>
        <Route index element={<Home />} />
        <Route path="pakages" element={<Pakages />} />
        <Route path="gallery" element={<GallerySection/>} />
        <Route path="contact" element={<ContactJourney/>} />
          <Route path="/tours/anuradapuratown" element={<AnuradapuraDayTours />} />
          <Route path="/tours/12-days-classic" element={<TwelveDays />} />
        <Route path="/tours/five-days" element={<FiveDays />} />
      </Route>
    </Routes>
  );
}

export default App;