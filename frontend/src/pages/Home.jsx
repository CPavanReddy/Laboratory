import { useEffect, useState } from "react";
import api from "../api/axios";

import hero1 from "../assets/images/hero1.jpg";
import hero2 from "../assets/images/hero2.jpg";
import hero3 from "../assets/images/hero3.jpg";
import hero4 from "../assets/images/hero4.jpg";
import hero5 from "../assets/images/hero5.jpg";

const heroImages = [hero1, hero2, hero3, hero4, hero5];

export default function Home() {
  const [current, setCurrent] = useState(0);
  const [tests, setTests] = useState([]);
  const [loading, setLoading] = useState(true);

  /* ================= HERO SLIDER ================= */
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) =>
        prev === heroImages.length - 1 ? 0 : prev + 1
      );
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  /* ================= FETCH TESTS ================= */
  useEffect(() => {
    fetchPopularTests();
  }, []);

  const fetchPopularTests = async () => {
    try {
      const res = await api.get("/admin/tests/public/active"); // ✅ FIXED URL
      setTests(res.data.slice(0, 6));
    } catch (error) {
      console.error("Failed to load tests", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full">

      {/* ================= HERO ================= */}
      <section className="bg-blue-50 py-16 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-10 items-center">

          <div>
            <h1 className="text-4xl font-bold text-gray-800 mb-4">
              Accurate Tests. Trusted Results.
            </h1>
            <p className="text-gray-600 mb-6">
              Pavan Laboratory delivers reliable diagnostic services with
              advanced technology, experienced technicians, and quick reports.
            </p>
            <div className="flex gap-4">
              <a
                href="/tests"
                className="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700"
              >
                Book Test
              </a>
              <a
                href="/home-collection"
                className="border border-blue-600 text-blue-600 px-6 py-3 rounded hover:bg-blue-100"
              >
                Request Home Collection
              </a>
            </div>
          </div>

          <div className="relative w-full h-[260px] sm:h-[320px] md:h-[360px]">
            {heroImages.map((img, index) => (
              <img
                key={index}
                src={img}
                alt="Parth Laboratory"
                className={`absolute inset-0 w-full h-full object-contain transition-opacity duration-1000 ${
                  index === current ? "opacity-100 z-10" : "opacity-0 z-0"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            "NABL Certified Lab",
            "Experienced Technicians",
            "Accurate & Fast Reports",
            "Affordable Pricing",
          ].map((item, index) => (
            <div
              key={index}
              className="p-6 border rounded shadow-sm hover:shadow-md"
            >
              <p className="font-semibold">{item}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-14 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl font-bold mb-8 text-center">
            Popular Tests
          </h2>

          {loading ? (
            <p className="text-center text-gray-500">Loading tests...</p>
          ) : tests.length === 0 ? (
            <p className="text-center text-gray-500">No tests available</p>
          ) : (
            <div className="grid md:grid-cols-3 gap-6">
              {tests.map((test) => (
                <div
                  key={test._id}
                  className="bg-white p-6 rounded shadow hover:shadow-md"
                >
                  <h3 className="font-semibold mb-2">{test.name}</h3>
                  <p className="text-sm text-gray-600 mb-2">
                    {test.description}
                  </p>
                  <p className="text-gray-800 font-medium mb-4">
                    Price: ₹{test.price}
                  </p>
                  <a
                    href="/home-collection"
                    className="text-blue-600 font-semibold"
                  >
                    Book Now →
                  </a>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="bg-blue-600 py-14 text-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold mb-6">
            Home Sample Collection
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
            <div>Book</div>
            <div>Sample Collection</div>
            <div>Testing</div>
            <div>Report Delivery</div>
          </div>

          <a
            href="/home-collection"
            className="bg-white text-blue-600 px-6 py-3 rounded font-semibold"
          >
            Request Home Collection
          </a>
        </div>
      </section>

      <section className="bg-gray-100 py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-xl sm:text-2xl font-bold mb-6">
            Need Assistance? Contact Us
          </h2>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <a
              href="tel:+91987654321"
              className="bg-blue-600 text-white px-6 py-3 rounded w-full sm:w-auto"
            >
              📞 Call Us
            </a>
            <a
              href="https://wa.me/919876543210"
              className="bg-green-600 text-white px-6 py-3 rounded w-full sm:w-auto"
            >
              💬 WhatsApp
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
