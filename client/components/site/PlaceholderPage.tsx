import { Link } from "react-router-dom";

export default function PlaceholderPage({ title }: { title: string }) {
  return (
    <div className="container py-24">
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="text-3xl font-extrabold md:text-4xl">{title}</h1>
        <p className="mt-3 text-foreground/80">
          This page is coming soon. Want it designed next? Tell us the details and we’ll build it.
        </p>
        <div className="mt-6">
          <Link to="/contact" className="underline underline-offset-4">Get in Touch</Link>
        </div>
      </div>
    </div>
  );
}
