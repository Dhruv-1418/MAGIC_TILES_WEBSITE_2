import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const IMAGES = [
  {
    src: "https://sp-ao.shortpixel.ai/client/to_auto,q_lossless,ret_img,w_850,h_551/https://www.orientbell.com/blog/wp-content/uploads/2022/01/850x550-Pix_2.jpg",
    caption: "Matte Finish Floor Tiles – Modern Home Interior",
  },
  {
    src: "https://images.orientbell.com/media/catalog/product/s/u/super_gloss_jeriba_quartzite_blue.jpg",
    caption: "Gloss Surface Wall Tiles – Living Room",
  },
  {
    src: "https://obl-new.orientbell.com/media/Oblimage/Modular_Kitchen_Design/Small_Kitchen/DR_Decor_Protea_Flower-Art-&DR_DGVT_Mystery_Taupe_Grey_600x1200mm.jpg",
    caption: "Heat-resistant Kitchen Tiles – Minimalist Kitchen",
  },
  {
    src: "https://dolphy.in/assets/d5278ac8-0b52-4ea4-b19a-39eb8515d10c",
    caption: "Waterproof Bathroom Tiles – Elegant Bathroom",
  },
  {
    src: "https://cdn.mos.cms.futurecdn.net/ZQHAhM8Y9v29GqTgwoSwKB.jpg",
    caption: "Outdoor Paving – Contemporary Patio",
  },
];

export default function Gallery() {
  return (
    <section className="container py-16 md:py-24" id="gallery">
      <div className="mb-10 flex items-end justify-between gap-6">
        <div>
          <h2 className="text-3xl font-extrabold md:text-4xl">Gallery</h2>
          <p className="mt-2 text-foreground/80">Inspiration for living rooms, kitchens, bathrooms, offices and outdoor spaces.</p>
        </div>
        <Button asChild variant="outline" className="hidden md:inline-flex">
          <Link to="/gallery">View More Designs</Link>
        </Button>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {IMAGES.map((img, i) => (
          <figure key={i} className="group relative overflow-hidden rounded-xl border bg-card shadow-sm">
            <img src={img.src} alt={img.caption} className="h-56 w-full object-cover transition-transform duration-300 group-hover:scale-105" loading="lazy" />
            <figcaption className="absolute inset-x-0 bottom-0 translate-y-1/2 px-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
              <span className="inline-block rounded-md bg-background/90 px-3 py-2 text-xs shadow-md">{img.caption}</span>
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="mt-8 md:hidden">
        <Button asChild variant="outline" className="w-full"><Link to="/gallery">View More Designs</Link></Button>
      </div>
    </section>
  );
}
