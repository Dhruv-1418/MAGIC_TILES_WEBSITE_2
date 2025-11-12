import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export default function Contact() {
  const [status, setStatus] = useState<string | null>(null);

  const onSubmit: React.FormEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get("name") || "");
    const contact = String(fd.get("contact") || "");
    const message = String(fd.get("message") || "");
    if (!name || !contact || !message) {
      setStatus("Please fill in all fields.");
      return;
    }
    setStatus("Thanks! We’ll get back within 24 hours.");
    e.currentTarget.reset();
  };

  return (
    <section className="container py-16 md:py-24" id="contact">
      <div className="mb-8">
        <h2 className="text-3xl font-extrabold md:text-4xl">Get in Touch</h2>
        <p className="mt-2 text-foreground/80">Have a project or need a custom quote? We’d love to help.</p>
      </div>
      <div className="grid gap-8 md:grid-cols-2">
        <form onSubmit={onSubmit} className="rounded-xl border bg-card p-6 shadow-sm space-y-4">
          <div>
            <label htmlFor="name" className="mb-1 block text-sm font-medium">Name</label>
            <Input id="name" name="name" placeholder="Your full name" />
          </div>
          <div>
            <label htmlFor="contact" className="mb-1 block text-sm font-medium">Email / Phone</label>
            <Input id="contact" name="contact" placeholder="email@example.com / 9904400183" />
          </div>
          <div>
            <label htmlFor="message" className="mb-1 block text-sm font-medium">Message / Tile Requirement</label>
            <Textarea id="message" name="message" placeholder="Tell us about your space and tile preferences" rows={5} />
          </div>
          {status && <p className="text-sm text-foreground/80">{status}</p>}
          <div className="pt-2">
            <Button type="submit" className="w-full md:w-auto">Submit</Button>
          </div>
        </form>
        <div className="space-y-4">
          <div className="rounded-xl border bg-card p-6 shadow-sm">
            <h3 className="font-semibold">Contact Details</h3>
            <ul className="mt-3 space-y-2 text-sm text-foreground/80">
              <li>📍 Address: 24 Ceramic Park Road, Morbi, Gujarat, India</li>
              <li>📧 Email: <a className="underline" href="mailto:raj.vachhani1418@gmail.com">raj.vachhani1418@gmail.com</a></li>
              <li>📞 Phone: <a className="underline" href="tel:9904400183">9904400183</a></li>
            </ul>
          </div>
          <div className="overflow-hidden rounded-xl border shadow-sm">
            <iframe
              title="Magic Ceramic Tiles Location"
              width="100%"
              height="300"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src="https://www.google.com/maps?q=24%20Ceramic%20Park%20Road%2C%20Morbi%2C%20Gujarat%2C%20India&output=embed"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
