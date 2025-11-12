const TESTIMONIALS = [
  {
    name: "Rohit Mehta",
    title: "Interior Designer",
    quote:
      "Magic Ceramic Tiles completely transformed our home. The designs are stunning and the quality unmatched.",
  },
  {
    name: "Neha Patel",
    title: "Homeowner",
    quote: "Best tile experience ever! Excellent service and long-lasting products.",
  },
  {
    name: "Aarav Shah",
    title: "Builder",
    quote: "Reliable supply and beautiful designs. My clients love the finishes.",
  },
];

export default function Testimonials() {
  return (
    <section className="container py-16 md:py-24" id="testimonials">
      <h2 className="text-3xl font-extrabold md:text-4xl">Testimonials</h2>
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {TESTIMONIALS.map((t) => (
          <figure key={t.name} className="rounded-xl border bg-card p-6 shadow-sm">
            <blockquote className="text-foreground/90">“{t.quote}”</blockquote>
            <figcaption className="mt-4 text-sm text-foreground/70">— {t.name}, {t.title}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
