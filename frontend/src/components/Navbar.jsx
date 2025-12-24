import { useState } from "react";
import logo from "../assets/images/image.png";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <nav className="sticky top-0 z-50 bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">

          <div className="flex items-center">
            <img
              src={logo}
              alt="Parth Laboratory Logo"
              className="h-10 w-auto"
            />
          </div>

          <ul className="hidden md:flex space-x-6 font-medium">
            <li><a href="/" className="hover:text-blue-600">Home</a></li>
            <li><a href="/about" className="hover:text-blue-600">About</a></li>
            <li><a href="/tests" className="hover:text-blue-600">Tests</a></li>
            <li><a href="/packages" className="hover:text-blue-600">Health Packages</a></li>
            <li><a href="/home-collection" className="hover:text-blue-600">Home Collection</a></li>
            <li><a href="/contact" className="hover:text-blue-600">Contact Us</a></li>
          </ul>

          <div className="flex items-center gap-3">
            <a
              href="tel:+91987654321"  className="md:hidden bg-blue-600 text-white px-3 py-1 rounded text-sm">  📞 Call US
             </a>

            <a
              href="tel:+91987654321"
              className="hidden md:inline-block bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">  📞 Call Us 
             </a>

            <button  className="md:hidden text-2xl"  onClick={() => setMenuOpen(!menuOpen)}> ☰ </button>
          </div>
        </div>

        {menuOpen && (
          <div className="md:hidden bg-white shadow-lg">
            <ul className="flex flex-col space-y-3 px-4 py-4">
              <li><a href="/" onClick={() => setMenuOpen(false)}>Home</a></li>
              <li><a href="/about" onClick={() => setMenuOpen(false)}>About</a></li>
              <li><a href="/tests" onClick={() => setMenuOpen(false)}>Tests</a></li>
              <li><a href="/packages" onClick={() => setMenuOpen(false)}>Health Packages</a></li>
              <li><a href="/home-collection" onClick={() => setMenuOpen(false)}>Home Collection</a></li>
              <li><a href="/contact" onClick={() => setMenuOpen(false)}>Contact Us</a></li>
            </ul>
          </div>
        )}
      </nav>
    </>
  );
}
