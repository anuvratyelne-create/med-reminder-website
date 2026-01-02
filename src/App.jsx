import Hero from "./components/Hero";
import Section from "./components/Section";
import Benefits from "./components/Benefits";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="font-sans bg-slate-50">
      <Hero />

      <Section
        title="The Problem"
        content="Doctors and clinics spend valuable time on manual medication follow-ups. Patients forget doses, staff workload increases, and treatment outcomes suffer."
        image="https://webengage.com/wp-content/uploads/sites/4/2023/09/Use-Case-1.jpg"
      />

      <Section
        title="Our Solution"
        content="We automate prescription reminders through WhatsApp, based on doctor-defined schedules and patient consent, reducing manual work completely."
        image="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5"
        reverse
      />

      <Benefits />

      <Section
        title="Our Vision"
        content="To simplify healthcare operations and help doctors focus on patient care instead of repetitive administrative tasks."
        image="https://images.unsplash.com/photo-1581056771107-24ca5f033842"
      />

      <Footer />
    </div>
  );
}
