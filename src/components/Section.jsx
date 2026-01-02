export default function Section({ title, content, image, reverse }) {
  return (
    <section className="py-24 px-6">
      <div
        className={`max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center ${
          reverse ? "md:flex-row-reverse" : ""
        }`}
      >
        <div>
          <h2 className="text-3xl font-semibold mb-4">{title}</h2>
          <p className="text-slate-600 text-lg leading-relaxed">{content}</p>
        </div>

        <img src={image} alt={title} className="rounded-2xl shadow-md" />
      </div>
    </section>
  );
}
