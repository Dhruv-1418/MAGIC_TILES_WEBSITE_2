import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="border-t bg-secondary/50">
      <div className="container py-12 grid gap-8 md:grid-cols-3">
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <img
              src="https://cdn.builder.io/api/v1/image/assets%2Fd2ba1823517d43d1b55620519f32606b%2F9fafd2bf1f944ab3b167b7607a7961d5?format=webp&width=160"
              alt="Magic Ceramic Tiles logo"
              className="h-9 w-auto rounded-sm object-contain"
              decoding="async"
            />
            <span className="text-lg font-extrabold tracking-tight">Magic Ceramic Tiles</span>
          </div>
          <p className="text-sm text-foreground/70 max-w-sm">
            Premium ceramic and porcelain tiles for residential, commercial, and architectural spaces.
          </p>
          <div className="flex items-center gap-4 pt-2">
            <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook" className="text-foreground/70 hover:text-foreground">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M22 12a10 10 0 1 0-11.5 9.9v-7h-2v-3h2v-2.3c0-2 1.2-3.1 3-3.1.9 0 1.8.1 1.8.1v2h-1c-1 0-1.3.6-1.3 1.2V12h2.3l-.4 3h-1.9v7A10 10 0 0 0 22 12"/></svg>
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram" className="text-foreground/70 hover:text-foreground">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5m10 2H7a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3m-5 3a5 5 0 1 1-5 5 5 5 0 0 1 5-5m6.5-.8a1.2 1.2 0 1 1-1.2 1.1 1.2 1.2 0 0 1 1.2-1.1Z"/></svg>
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="text-foreground/70 hover:text-foreground">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm-9.8 7.6H6.4V19h2.8zm.3-3.3a1.5 1.5 0 1 0-1.6 1.5 1.5 1.5 0 0 0 1.6-1.5M20 14.4c0-2.4-1.3-3.5-3.1-3.5a2.7 2.7 0 0 0-2.5 1.4h-.1v-1.2H11.5V19h2.8v-4c0-1.1.2-2.1 1.6-2.1s1.4 1.2 1.4 2.1V19H20z"/></svg>
            </a>
          </div>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Company</h4>
          <ul className="space-y-2 text-sm text-foreground/70">
            <li><Link to="/about" className="hover:text-foreground">About Us</Link></li>
            <li><Link to="/products" className="hover:text-foreground">Products</Link></li>
            <li><Link to="/gallery" className="hover:text-foreground">Gallery</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Legal</h4>
          <ul className="space-y-2 text-sm text-foreground/70">
            <li><a href="#" className="hover:text-foreground">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-foreground">Terms & Conditions</a></li>
            <li><a href="#" className="hover:text-foreground">Sitemap</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t">
        <div className="container py-6 text-xs text-foreground/70 flex items-center justify-between">
          <span>Copyright © 2025 Magic Ceramic Tiles. All Rights Reserved.</span>
          <span>Made with care for modern living.</span>
        </div>
      </div>
    </footer>
  );
}
