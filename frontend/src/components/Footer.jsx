export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-10">
      <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
 
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">
            Pavan Laboratory
          </h3>
          <p className="text-sm">
            Pavan Laboratory is a trusted diagnostic center providing accurate,
            reliable, and timely medical test results with modern equipment and
            experienced technicians.
          </p>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">
            Quick Links
          </h3>
          <ul className="space-y-2 text-sm">
            <li><a href="/" className="hover:text-white">Home</a></li>
            <li><a href="/about" className="hover:text-white">About Us</a></li>
            <li><a href="/tests" className="hover:text-white">Tests</a></li>
            <li><a href="/contact" className="hover:text-white">Contact Us</a></li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-white mb-3">
            Tests & Packages
          </h3>
          <ul className="space-y-2 text-sm">
            <li>Blood Tests</li>
            <li>Thyroid Tests</li>
            <li>Diabetes Tests</li>
            <li>Health Packages</li>
            <li>Lipid / Heart Tests</li>
            <li>Kidney / Renal Test </li>
            
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-white mb-3">
            Contact Info
          </h3>
          <ul className="space-y-2 text-sm">
            <li>📍 Bengaluru</li>
            <li>📞 +91 987654321</li>
            <li>✉️ parthlab@gmail.com</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-gray-700 py-4 text-center text-sm">
        <p>
          © {new Date().getFullYear()} Pavan Laboratory. All Rights Reserved.
        </p>
        <p className="text-gray-500 mt-1">
          Design & Developed by @PavanKumarReddy
        </p>
      </div>
    </footer>
  );
}
