
import { Routes, Route } from "react-router-dom";
import MainSection from "./Components/MainComponents/MainSection.tsx";
import Home from "./Components/Home/Home.tsx";
import Pakages from "./Components/Pakages/Pakages.tsx";
import GallerySection from "./Components/Gallery/GalleySection.tsx";
import ContactJourney from "./Components/Contact/ContactJourney.tsx";
import AnuradapuraDayTours from "./Components/Pakages/Components/AnuradapuraDayTours.tsx";



function App() {
  return (
    <Routes>
      <Route path="/" element={<MainSection />}>
        <Route index element={<Home />} />
        <Route path="pakages" element={<Pakages />} />
        <Route path="gallery" element={<GallerySection/>} />
        <Route path="contact" element={<ContactJourney/>} />
          <Route path="/tours/anuradaouratown" element={<AnuradapuraDayTours />} />
      </Route>
    </Routes>
  );
}

export default App;