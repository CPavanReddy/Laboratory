export default function About() {
  return (
    <div className="w-full">

      <section className="bg-blue-50 py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            About Pavan Laboratory
          </h1>
          <p className="text-gray-600 max-w-3xl mx-auto">
            Pavan Laboratory is a trusted diagnostic center committed to
            delivering accurate, timely, and affordable medical test results
            using modern technology and experienced professionals.
          </p>
        </div>
      </section>

      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-10 items-center">

          <div>
            <h2 className="text-2xl font-bold mb-4">
              Laboratory Introduction
            </h2>
            <p className="text-gray-600">
              Established with a vision to provide reliable diagnostic services,
              Pavan Laboratory offers a wide range of pathology and health
              screening tests. We follow strict quality standards to ensure
              accurate results and patient safety at every step.
            </p>
          </div>

          <div className="bg-gray-100 rounded-lg p-8 text-center">
            <p className="text-lg font-semibold text-gray-700">
              Trusted by doctors & patients
            </p>
            <p className="text-sm text-gray-500 mt-2">
              Accurate diagnostics • Professional care
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-8">

          <div className="border rounded-lg p-6 bg-white shadow-sm">
            <h3 className="text-xl font-bold mb-3">Our Vision</h3>
            <p className="text-gray-600">
              To become a leading diagnostic laboratory by providing high-quality,
              reliable, and affordable healthcare services to the community.
            </p>
          </div>

          <div className="border rounded-lg p-6 bg-white shadow-sm">
            <h3 className="text-xl font-bold mb-3">Our Mission</h3>
            <p className="text-gray-600">
              To deliver precise diagnostic results with integrity, advanced
              technology, and patient-focused care while maintaining the highest
              standards of quality.
            </p>
          </div>

        </div>
      </section>

      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl font-bold mb-6 text-center">
            Experience & Credibility
          </h2>

          <div className="grid md:grid-cols-3 gap-6 text-center">
            <div className="border p-6 rounded shadow-sm">
              <p className="font-semibold">Experienced Technicians</p>
              <p className="text-sm text-gray-600 mt-2">
                Skilled professionals with years of diagnostic expertise.
              </p>
            </div>

            <div className="border p-6 rounded shadow-sm">
              <p className="font-semibold">Trusted by Doctors</p>
              <p className="text-sm text-gray-600 mt-2">
                Reliable reports accepted by leading healthcare providers.
              </p>
            </div>

            <div className="border p-6 rounded shadow-sm">
              <p className="font-semibold">Quality Assurance</p>
              <p className="text-sm text-gray-600 mt-2">
                Strict quality checks at every stage of testing.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl font-bold mb-6 text-center">
            Infrastructure & Equipment
          </h2>

          <p className="text-gray-600 max-w-3xl mx-auto text-center">
            Our laboratory is equipped with modern diagnostic instruments and
            advanced testing systems that ensure accuracy, efficiency, and
            safety. We continuously upgrade our infrastructure to meet evolving
            medical standards.
          </p>
        </div>
      </section>

    </div>
  );
}
