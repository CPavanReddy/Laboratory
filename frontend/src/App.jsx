import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Tests from "./pages/Tests";
import Packages from "./pages/Packages";
import Contact from "./pages/Contact";
import HomeCollection from "./pages/HomeCollection";

export default function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/tests" element={<Tests />} />
        <Route path="/packages" element={<Packages />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/home-collection" element={<HomeCollection />} />

      </Routes>
      <About/>
      <Tests/>
      <Packages/>
      <HomeCollection/>
      <Contact/>
      <Footer />
    </>
  );
}
