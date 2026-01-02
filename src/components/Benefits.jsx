export default function Benefits() {
  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-semibold text-center mb-16">Benefits</h2>

        <div className="grid md:grid-cols-2 gap-10">
          <div className="p-8 border rounded-2xl shadow-sm">
            <h3 className="text-xl font-semibold mb-4">
              For Doctors & Clinics
            </h3>
            <ul className="space-y-3 text-slate-600">
              <li>• Reduced staff workload</li>
              <li>• No manual follow-ups</li>
              <li>• Improved patient adherence</li>
              <li>• Time saved daily</li>
            </ul>
          </div>

          <div className="p-8 border rounded-2xl shadow-sm">
            <h3 className="text-xl font-semibold mb-4">For Patients</h3>
            <ul className="space-y-3 text-slate-600">
              <li>• Never miss a dose</li>
              <li>• Clear WhatsApp reminders</li>
              <li>• Simple communication</li>
              <li>• Better treatment outcomes</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
