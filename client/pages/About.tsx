import Layout from "@/components/site/Layout";
import { Link } from "react-router-dom";

export default function AboutPage() {
  return (
    <Layout>
      <section className="relative">
        <div
          className="absolute inset-0 -z-10 bg-cover bg-center"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1505691723518-36a75f3c2e3d?q=80&w=1920&auto=format&fit=crop)",
          }}
          aria-hidden
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-background/90 via-background/70 to-background/30" aria-hidden />
        <div className="container py-20 md:py-28">
          <span className="inline-block rounded-full border px-3 py-1 text-xs font-semibold text-foreground/70 backdrop-blur">About Magic Ceramic Tiles</span>
          <h1 className="mt-4 max-w-3xl text-4xl font-extrabold leading-tight md:text-5xl">Crafting Timeless Surfaces for Modern Living</h1>
          <p className="mt-4 max-w-2xl text-base text-foreground/80 md:text-lg">
            For years, Magic Ceramic Tiles has been at the forefront of design and manufacturing, delivering premium ceramic and porcelain tiles that blend durability with modern aesthetics.
          </p>
        </div>
      </section>

      <section className="container py-16 md:py-24">
        <div className="grid items-start gap-10 md:grid-cols-2">
          <div>
            <h2 className="text-2xl font-extrabold md:text-3xl">Our Story</h2>
            <p className="mt-4 text-foreground/80">
              We believe every surface tells a story. From concept to creation, our team combines craftsmanship with advanced technology to produce tiles that stand the test of time. Our portfolio spans residential, commercial, and architectural spaces across the globe.
            </p>
            <p className="mt-3 text-foreground/80">
              Sustainability guides everything we do — from sourcing eco-friendly raw materials to optimizing energy-efficient production lines. The result: elegant, responsible products you can trust.
            </p>
            <ul className="mt-6 grid gap-3 text-sm">
              <li className="flex items-center gap-3"><span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-accent">🏭</span><span>State-of-the-art manufacturing with strict quality control</span></li>
              <li className="flex items-center gap-3"><span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-accent">🌿</span><span>Eco-friendly processes and recyclable packaging</span></li>
              <li className="flex items-center gap-3"><span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-accent">🌍</span><span>Global exports and trusted logistics network</span></li>
            </ul>
          </div>
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=1600&auto=format&fit=crop"
              alt="Magic Ceramic Tiles manufacturing and design"
              className="rounded-xl shadow-lg"
              loading="lazy"
            />
            <div className="absolute -bottom-6 -right-6 -z-10 h-40 w-40 rounded-xl bg-accent" aria-hidden />
          </div>
        </div>
      </section>

      <section className="container py-12 md:py-16">
        <div className="grid gap-6 rounded-2xl border bg-card p-6 shadow-sm sm:grid-cols-2 lg:grid-cols-4">
          <Stat label="Years of Craftsmanship" value="15+" />
          <Stat label="Designs & Finishes" value="500+" />
          <Stat label="Countries Served" value="30+" />
          <Stat label="Annual Capacity (sqm)" value="5M+" />
        </div>
      </section>

      <section className="container py-16 md:py-24">
        <div className="mb-8 max-w-2xl">
          <h2 className="text-2xl font-extrabold md:text-3xl">How We Work</h2>
          <p className="mt-2 text-foreground/80">A reliable, design-led process from brief to delivery.</p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          <Step no="01" title="Design & R&D" desc="Trend research, material testing, and surface development." />
          <Step no="02" title="Production" desc="Precision manufacturing with rigorous QA at every stage." />
          <Step no="03" title="Logistics" desc="On-time global delivery through our trusted partners." />
        </div>
      </section>

      <section className="container pb-20 md:pb-28">
        <div className="rounded-2xl border bg-gradient-to-r from-secondary to-background p-8 text-center md:p-12">
          <h3 className="text-2xl font-extrabold md:text-3xl">Ready to elevate your space?</h3>
          <p className="mx-auto mt-2 max-w-2xl text-foreground/80">Explore our latest collections or request a tailored quote for your project.</p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-sm font-semibold">
            <Link to="/products" className="rounded-md bg-primary px-5 py-3 text-primary-foreground shadow-lg">View Collection</Link>
            <Link to="/contact" className="rounded-md border px-5 py-3 hover:bg-accent">Request a Quote</Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border bg-background p-6 text-center">
      <div className="text-3xl font-extrabold">{value}</div>
      <div className="mt-1 text-sm text-foreground/70">{label}</div>
    </div>
  );
}

function Step({ no, title, desc }: { no: string; title: string; desc: string }) {
  return (
    <div className="rounded-xl border bg-card p-6 shadow-sm">
      <div className="text-xs font-semibold text-foreground/60">{no}</div>
      <h4 className="mt-2 font-semibold">{title}</h4>
      <p className="mt-1 text-sm text-foreground/70">{desc}</p>
    </div>
  );
}
