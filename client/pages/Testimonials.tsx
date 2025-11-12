import Layout from "@/components/site/Layout";

const TESTIMONIALS = [
  { name: "Rohit Mehta", title: "Interior Designer", quote: "Magic Ceramic Tiles completely transformed our home. The designs are stunning and the quality unmatched." },
  { name: "Neha Patel", title: "Homeowner", quote: "Best tile experience ever! Excellent service and long-lasting products." },
  { name: "Aarav Shah", title: "Builder", quote: "Reliable supply and beautiful designs. My clients love the finishes." },
  { name: "Simran Kaur", title: "Architect", quote: "Excellent design options and consistent sizing — a pleasure to specify." },
  { name: "Vikas Verma", title: "Contractor", quote: "On-time deliveries and tough outdoor tiles that last." },
  { name: "Maya Desai", title: "Homeowner", quote: "The matte textures are gorgeous and feel premium underfoot." },
];

export default function TestimonialsPage() {
  return (
    <Layout>
      <section className="container py-20 md:py-28">
        <span className="inline-block rounded-full border px-3 py-1 text-xs font-semibold text-foreground/70">What Clients Say</span>
        <h1 className="mt-4 max-w-3xl text-4xl font-extrabold leading-tight md:text-5xl">Trusted by Homeowners and Professionals</h1>
        <p className="mt-4 max-w-2xl text-foreground/80">Real stories from people who build with and live on our tiles.</p>
      </section>

      <section className="container pb-20 md:pb-28">
        <div className="grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <figure key={t.name} className="rounded-xl border bg-card p-6 shadow-sm">
              <blockquote className="text-foreground/90">“{t.quote}”</blockquote>
              <figcaption className="mt-4 text-sm text-foreground/70">— {t.name}, {t.title}</figcaption>
            </figure>
          ))}
        </div>
      </section>
    </Layout>
  );
}
