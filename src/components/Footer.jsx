export default function Footer() {
  return (
    <footer id="contact" className="bg-slate-900 text-slate-300 py-16 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">
        <div>
          <h4 className="text-white font-semibold text-lg mb-3">
            Healthcare Automation Platform
          </h4>
          <p className="text-sm leading-relaxed">
            Automating prescription reminders to reduce doctor workload and
            improve patient adherence.
          </p>
        </div>

        <div className="text-sm">
          <p>Email: nagpurrockstar44@gmail.com</p>
          <p className="mt-2">Location: India</p>
          <p className="mt-4 text-xs text-slate-400">
            WhatsApp messages are sent only with patient consent for
            prescription reminders.
          </p>
        </div>
      </div>
    </footer>
  );
}
