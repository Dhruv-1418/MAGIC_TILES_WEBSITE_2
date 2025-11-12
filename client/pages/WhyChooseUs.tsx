import Layout from "@/components/site/Layout";

const ITEMS = [
  { icon: "✅", title: "Superior Quality", desc: "Crafted with precision and durability." },
  { icon: "🎨", title: "Stylish Variety", desc: "Over 500+ modern designs and finishes." },
  { icon: "🌿", title: "Eco-Friendly", desc: "Made with sustainable raw materials." },
  { icon: "⚙️", title: "Advanced Technology", desc: "Produced with the latest machinery." },
  { icon: "⏱", title: "On-Time Delivery", desc: "Trusted logistics and fast supply chain." },
];

export default function WhyChooseUsPage() {
  return (
    <Layout>
      <section className="container py-20 md:py-28">
        <span className="inline-block rounded-full border px-3 py-1 text-xs font-semibold text-foreground/70">Why Magic Ceramic Tiles</span>
        <h1 className="mt-4 max-w-3xl text-4xl font-extrabold leading-tight md:text-5xl">Built for Performance. Designed for Beauty.</h1>
        <p className="mt-4 max-w-2xl text-foreground/80">Here’s why homeowners, builders, and architects choose us.</p>
      </section>

      <section className="container pb-12 md:pb-16">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ITEMS.map((it) => (
            <div key={it.title} className="rounded-xl border bg-card p-6 shadow-sm">
              <div className="text-2xl" aria-hidden>{it.icon}</div>
              <h3 className="mt-3 font-semibold">{it.title}</h3>
              <p className="mt-1 text-sm text-foreground/70">{it.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container pb-20 md:pb-28 grid gap-10 md:grid-cols-2">
        <div className="rounded-xl border bg-card p-6 shadow-sm">
          <h2 className="text-xl font-extrabold">Sustainability</h2>
          <p className="mt-2 text-foreground/80">Low-emission kilns, water recycling, and eco-friendly raw materials help us minimize our footprint while maximizing performance.</p>
          <ul className="mt-4 list-disc pl-5 text-sm text-foreground/70">
            <li>Recyclable packaging</li>
            <li>Energy-efficient production lines</li>
            <li>Responsible sourcing</li>
          </ul>
        </div>
        <div className="rounded-xl border bg-card p-6 shadow-sm">
          <h2 className="text-xl font-extrabold">Certifications</h2>
          <p className="mt-2 text-foreground/80">Quality standards ensure consistency and reliability for projects of any scale.</p>
          <ul className="mt-4 list-disc pl-5 text-sm text-foreground/70">
            <li>ISO-aligned QA processes</li>
            <li>Slip-resistance and load testing</li>
            <li>Color-fastness and stain resistance checks</li>
          </ul>
        </div>
      </section>
    </Layout>
  );
}
