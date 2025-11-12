export default function About() {
  return (
    <section className="container py-16 md:py-24" id="about">
      <div className="grid items-center gap-10 md:grid-cols-2">
        <div>
          <h2 className="text-3xl font-extrabold md:text-4xl">About Us</h2>
          <p className="mt-4 text-foreground/80">
            At Magic Ceramic Tiles, we believe every surface tells a story. With years of craftsmanship and innovation, we manufacture and supply world-class ceramic and porcelain tiles designed for timeless beauty and lasting performance.
          </p>
          <p className="mt-3 text-foreground/80">
            Our mission is to inspire modern living spaces through artistic design, sustainable materials, and cutting-edge technology.
          </p>
          <ul className="mt-6 grid gap-3 text-sm">
            <li className="flex items-center gap-3"><span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-accent">🏭</span><span>State-of-the-art manufacturing</span></li>
            <li className="flex items-center gap-3"><span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-accent">🌿</span><span>Eco-friendly production</span></li>
            <li className="flex items-center gap-3"><span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-accent">🌍</span><span>Exporting globally</span></li>
          </ul>
        </div>
        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=1600&auto=format&fit=crop"
            alt="Modern interior with ceramic tiles"
            className="rounded-xl shadow-lg"
            loading="lazy"
          />
          <div className="absolute -bottom-6 -left-6 -z-10 h-40 w-40 rounded-xl bg-accent" aria-hidden />
        </div>
      </div>
    </section>
  );
}
