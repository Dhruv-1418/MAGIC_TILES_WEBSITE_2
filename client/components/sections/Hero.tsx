import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export default function Hero() {
  return (
    <section className="relative">
      <div
        className="absolute inset-0 -z-10 bg-cover bg-center"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1505691723518-36a75f3c2e3d?q=80&w=1920&auto=format&fit=crop)",
        }}
        aria-hidden
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-background/80 via-background/60 to-background/30" aria-hidden />
      <div className="container flex min-h-[70svh] flex-col items-start justify-center py-24">
        <span className="inline-block rounded-full border px-3 py-1 text-xs font-semibold text-foreground/70 backdrop-blur">Premium Ceramic & Porcelain</span>
        <h1 className="mt-4 max-w-3xl text-4xl font-extrabold leading-tight md:text-6xl">
          Transform Your Space with the Magic of Ceramic Excellence
        </h1>
        <p className="mt-4 max-w-2xl text-base text-foreground/80 md:text-lg">
          Experience durability, style, and innovation with every tile from Magic Ceramic Tiles.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Button asChild className="shadow-lg">
            <Link to="/products">View Collection</Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/contact">Request a Quote</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
