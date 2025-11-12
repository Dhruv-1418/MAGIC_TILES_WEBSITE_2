import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";

const NAV = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Products", to: "/products" },
  { label: "Gallery", to: "/gallery" },
  { label: "Why Choose Us", to: "/why-choose-us" },
  { label: "Testimonials", to: "/testimonials" },
  { label: "Contact", to: "/contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <img
            src="https://cdn.builder.io/api/v1/image/assets%2Fd2ba1823517d43d1b55620519f32606b%2F9fafd2bf1f944ab3b167b7607a7961d5?format=webp&width=160"
            alt="Magic Ceramic Tiles logo"
            className="h-9 w-auto rounded-sm object-contain"
            decoding="async"
          />
          <span className="text-lg font-extrabold tracking-tight hidden sm:inline">Magic Ceramic Tiles</span>
        </Link>
        <nav className="flex items-center gap-4 md:gap-6">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={cn(
                "text-sm font-medium text-foreground/80 transition-colors hover:text-foreground",
                location.pathname === item.to && "text-foreground"
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
