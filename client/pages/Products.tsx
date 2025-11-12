import Layout from "@/components/site/Layout";
import ProductCategories from "@/components/sections/ProductCategories";
import { Link } from "react-router-dom";

export default function ProductsPage() {
  return (
    <Layout>
      <section className="relative">
        <div className="absolute inset-0 -z-10 bg-cover bg-center" style={{ backgroundImage: "url(https://images.unsplash.com/photo-1505691938895-1758d7feb511?q=80&w=1920&auto=format&fit=crop)" }} aria-hidden />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-background/90 via-background/70 to-background/30" aria-hidden />
        <div className="container py-20 md:py-28">
          <span className="inline-block rounded-full border px-3 py-1 text-xs font-semibold text-foreground/70 backdrop-blur">Our Products</span>
          <h1 className="mt-4 max-w-3xl text-4xl font-extrabold leading-tight md:text-5xl">Premium Ceramic & Porcelain Tile Collections</h1>
          <p className="mt-4 max-w-2xl text-base text-foreground/80 md:text-lg">From glossy wall tiles to heavy-duty outdoor options, discover surfaces engineered for performance and style.</p>
        </div>
      </section>

      <ProductCategories />

      <section className="container pb-20 md:pb-28">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-extrabold md:text-3xl">Featured Collections</h2>
            <p className="mt-2 text-foreground/80">Curated picks loved by designers and homeowners.</p>
          </div>
          <Link to="/contact" className="hidden md:inline-block rounded-md border px-4 py-2 text-sm hover:bg-accent">Request a Catalog</Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <CollectionCard
            title="Urban Matte"
            desc="Slip-resistant matte tiles ideal for modern minimal interiors."
            specs={["Sizes: 600x600, 800x800", "Finish: Matte", "Usage: Floor/Wall"]}
            img="https://images.orientbell.com/media/catalog/product/g/f/gft_odp_urban_rock_ft_f1.jpg"
          />
          <CollectionCard
            title="Luxe Gloss"
            desc="High-gloss surfaces for a premium, light-reflective finish."
            specs={["Sizes: 300x600, 600x1200", "Finish: Glossy", "Usage: Wall"]}
            img="https://www.nitco.in/nitcomedia/tiles/swatch/thumb/TIGVMGL1200X1800NOGL02010.jpg"
          />
          <CollectionCard
            title="Terra 3D"
            desc="Textured 3D tiles that create depth and dimension."
            specs={["Sizes: 300x600", "Finish: 3D Textured", "Usage: Feature Walls"]}
            img="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRajQH5BLgy2TlYpVG0l1k7hs_rHEMzBA1SCQ&s"
          />
        </div>
      </section>
    </Layout>
  );
}

function CollectionCard({ title, desc, specs, img }: { title: string; desc: string; specs: string[]; img: string }) {
  return (
    <div className="overflow-hidden rounded-xl border bg-card shadow-sm">
      <div className="relative">
        <img src={img} alt={title} className="h-48 w-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" aria-hidden />
      </div>
      <div className="p-5">
        <h3 className="font-semibold text-lg">{title}</h3>
        <p className="mt-1 text-sm text-foreground/70">{desc}</p>
        <ul className="mt-3 space-y-1 text-xs text-foreground/70">
          {specs.map((s) => (
            <li key={s}>• {s}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
