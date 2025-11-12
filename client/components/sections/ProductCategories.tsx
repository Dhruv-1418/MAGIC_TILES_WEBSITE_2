import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const CATEGORIES = [
  {
    title: "Wall Tiles",
    desc: "Add luxury and texture to your walls.",
    img: "https://lifencolors.in/cdn/shop/products/81d868_64e0a107875640c7a745bce47b64e2f0_mv2_a2ec432e-d376-4786-98dc-4828a29780cc.jpg?v=1753774630&width=320",
  },
  {
    title: "Floor Tiles",
    desc: "Stylish, scratch-resistant, and easy to maintain.",
    img: "https://m.media-amazon.com/images/I/8155sKSWT-L._AC_UF1000,1000_QL80_.jpg",
  },
  {
    title: "Bathroom Tiles",
    desc: "Elegant waterproof tiles for modern bathrooms.",
    img: "https://images.orientbell.com/media/seo_image/marbal_luxuary.jpg",
  },
  {
    title: "Kitchen Tiles",
    desc: "Heat-resistant and easy-clean surfaces.",
    img: "https://adilaceramic.com/uploads/pages/ezgif.com-webp-to-jpg%20(11).webp",
  },
  {
    title: "Outdoor & Parking Tiles",
    desc: "Built for durability and weatherproofing.",
    img: "https://materialdepot.in/_next/image?url=https%3A%2F%2Fmaterialdepot-images-hbh2cjbvbtfmanhx.z02.azurefd.net%2FV000548%2Fcopper-brown-2-ft-x-1-ft-matte-finish-stone-vitrified-parking-floor-tile-12-mm-1%2Ftl-00062-d-ash-grey-2-ft-x-1-ft-matte-finish-stone-vitrified-parking-floor-tile-12-mm-1%2F9.jpg%3Fwidth%3D600&w=828&q=75",
  },
  {
    title: "Designer & 3D Tiles",
    desc: "Unique patterns to elevate interior design.",
    img: "https://images.jdmagicbox.com/quickquotes/images_main/3d-square-design-tile-2220550360-05xk1bqw.jpg",
  },
];

export default function ProductCategories() {
  return (
    <section className="container py-16 md:py-24" id="products">
      <div className="mb-10 flex items-end justify-between gap-6">
        <div>
          <h2 className="text-3xl font-extrabold md:text-4xl">Product Categories</h2>
          <p className="mt-2 text-foreground/80">Organized and curated collections to fit every space.</p>
        </div>
        <Button asChild variant="outline" className="hidden md:inline-flex">
          <Link to="/products">Explore Full Product Range</Link>
        </Button>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {CATEGORIES.map((c) => (
          <div key={c.title} className="group overflow-hidden rounded-xl border bg-card shadow-sm">
            <div className="relative">
              <img src={c.img} alt={c.title} className="h-48 w-full object-cover transition-transform duration-300 group-hover:scale-105" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" aria-hidden />
            </div>
            <div className="p-5">
              <h3 className="font-semibold text-lg">{c.title}</h3>
              <p className="mt-1 text-sm text-foreground/70">{c.desc}</p>
              <div className="mt-4">
                <Button asChild size="sm"><Link to="/products">Explore</Link></Button>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-8 md:hidden">
        <Button asChild variant="outline" className="w-full"><Link to="/products">Explore Full Product Range</Link></Button>
      </div>
    </section>
  );
}
