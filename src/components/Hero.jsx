export default function Hero() {
  return (
    <section className="py-24 px-6 bg-gradient-to from-blue-50 to-white">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div>
          <span className="inline-block mb-4 text-sm font-semibold text-blue-600 bg-blue-100 px-4 py-1 rounded-full">
            Healthcare Automation
          </span>

          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Automated Prescription Reminders for Doctors
          </h1>

          <p className="text-lg text-slate-600 mb-8">
            Reduce missed doses and staff workload with consent-based WhatsApp
            prescription reminder automation.
          </p>

          <a
            href="#contact"
            className="inline-block bg-blue-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-blue-700 transition"
          >
            Contact Us
          </a>
        </div>

        <img
          src="https://images.unsplash.com/photo-1606206873764-fd15e242df52"
          alt="Doctor using digital system"
          className="rounded-2xl shadow-lg"
        />
      </div>
    </section>
  );
}
