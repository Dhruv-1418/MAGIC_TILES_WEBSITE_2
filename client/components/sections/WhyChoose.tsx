const ITEMS = [
  { icon: "✅", title: "Superior Quality", desc: "Crafted with precision and durability." },
  { icon: "🎨", title: "Stylish Variety", desc: "Over 500+ modern designs and finishes." },
  { icon: "🌿", title: "Eco-Friendly", desc: "Made with sustainable raw materials." },
  { icon: "⚙️", title: "Advanced Technology", desc: "Produced with the latest machinery." },
  { icon: "⏱", title: "On-Time Delivery", desc: "Trusted logistics and fast supply chain." },
];

export default function WhyChoose() {
  return (
    <section className="container py-16 md:py-24" id="why">
      <h2 className="text-3xl font-extrabold md:text-4xl">Why Choose Magic Ceramic Tiles</h2>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {ITEMS.map((it) => (
          <div key={it.title} className="rounded-xl border bg-card p-6 shadow-sm transition-shadow hover:shadow-md">
            <div className="text-2xl" aria-hidden>{it.icon}</div>
            <h3 className="mt-3 font-semibold">{it.title}</h3>
            <p className="mt-1 text-sm text-foreground/70">{it.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
