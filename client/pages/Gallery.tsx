import Layout from "@/components/site/Layout";

const CATEGORIES = [
  { name: "Living Rooms", imgs: [
    { src: "https://wintel.in/uploads/pages/matte-finish-tiles.webp", cap: "Matte Floor Tiles – Contemporary Living" },
    { src: "https://simpolo-web.s3.ap-south-1.amazonaws.com/uploads/media/blog/Stone-Textured-Depth.jpg", cap: "Textured Wall Tiles – Cozy Lounge" },
  ]},
  { name: "Kitchens", imgs: [
    { src: "https://tapron.co.uk/cdn/shop/articles/blog34-Kitchen_Backsplashfeaturedimage_1_b1db0d19-691f-44b1-90f4-94ade27ed061.jpg?v=1755016655", cap: "Heat-resistant Kitchen Tiles – Minimalist Kitchen" },
    { src: "https://www.thespruce.com/thmb/obp7gTfzE4CEYLTwUYgJeCfP8zw=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/FantasticFrank-13d5f2c9347f4dc493f475261c1310a5.jpeg", cap: "Porcelain Floors – Open-plan Kitchen" },
  ]},
  { name: "Bathrooms", imgs: [
    { src: "https://orientbell.com/media/design-images/Master%20Bathroom%20Design%20-%2031/Luxurious%20master%20bathroom%20design%20with%20white%20flower%20strips.webp", cap: "Waterproof Bathroom Tiles – Modern Bath" },
    { src: "https://www.maisonvalentina.net/en/inspiration-and-ideas/wp-content/uploads/2024/10/MV_01_24_DIAMOND-scaled.jpg", cap: "Designer Wall Tiles – Spa-inspired" },
  ]},
  { name: "Offices", imgs: [
    { src: "https://contentgrid.homedepot-static.com/hdus/en_US/DTCCOMNEW/Articles/DurableFlooringSection2.jpg", cap: "Scratch-resistant Floors – Workplace" },
    { src: "https://www.tarkettsee.com/media/img/M/IN_HP_LVT-Floors-iD_Square_Chambray_Sage_Green-Vellum_Beige-Carpet_Recharge_AC41_2024-001.jpg", cap: "Large-format Tiles – Lobby" },
  ]},
  { name: "Outdoor Areas", imgs: [
    { src: "https://d3joggurz1vobr.cloudfront.net/static/uploads/742998e2-4999-4979-bd42-41820e097710-1675918604112.jpeg", cap: "Outdoor & Parking Tiles – Weatherproof" },
    { src: "https://server.orientbell.com/media/850x450_Pix-C_1.jpg", cap: "Slip-resistant Outdoor Tiles – Patio" },
  ]},
];

export default function GalleryPage() {
  return (
    <Layout>
      <section className="container py-20 md:py-28">
        <span className="inline-block rounded-full border px-3 py-1 text-xs font-semibold text-foreground/70">Inspiration Gallery</span>
        <h1 className="mt-4 max-w-3xl text-4xl font-extrabold leading-tight md:text-5xl">Installations Across Homes and Workspaces</h1>
        <p className="mt-4 max-w-2xl text-foreground/80">Explore real-world projects using our ceramic and porcelain tiles.</p>
      </section>

      <section className="container pb-20 md:pb-28 space-y-12">
        {CATEGORIES.map((cat) => (
          <div key={cat.name}>
            <h2 className="text-xl font-extrabold md:text-2xl">{cat.name}</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {cat.imgs.map((img) => (
                <figure key={img.src} className="group relative overflow-hidden rounded-xl border bg-card shadow-sm">
                  <img src={img.src} alt={img.cap} className="h-56 w-full object-cover transition-transform duration-300 group-hover:scale-105" loading="lazy" />
                  <figcaption className="absolute inset-x-0 bottom-0 translate-y-1/2 px-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    <span className="inline-block rounded-md bg-background/90 px-3 py-2 text-xs shadow-md">{img.cap}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        ))}
      </section>
    </Layout>
  );
}
