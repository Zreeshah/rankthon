import { Link } from "react-router-dom";
import logo from "@/assets/logo.png";

const footerLinks = {
  Services: [
    { label: "Local SEO", href: "/services#local-seo" },
    { label: "E-commerce SEO", href: "/services#ecommerce-seo" },
    { label: "WordPress & Technical SEO", href: "/services#technical-seo" },
    { label: "GMB Optimization", href: "/services/gmb-optimization" },
    { label: "Content & Link Building", href: "/services#content" },
  ],
  Company: [
    { label: "About", href: "/about" },
    { label: "Case Studies", href: "/case-studies" },
    
    { label: "Contact", href: "/contact" },
  ],
  Legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
  ],
};

const Footer = () => (
  <footer className="border-t border-border bg-foreground text-background dark:bg-card dark:text-foreground">
    <div className="container py-16">
      <div className="grid gap-12 md:grid-cols-4">
        <div>
          <img src={logo} alt="Rankthon" className="h-8 w-auto brightness-0 invert" width={120} height={40} loading="lazy" />
          <p className="mt-4 text-sm leading-relaxed opacity-70">
            Data-driven SEO strategies that deliver measurable results for local businesses and e-commerce brands.
          </p>
        </div>
        {Object.entries(footerLinks).map(([category, links]) => (
          <div key={category}>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider opacity-50">
              {category}
            </h3>
            <ul className="space-y-3">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-sm opacity-70 transition-opacity hover:opacity-100"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mt-12 border-t border-background/10 pt-8 text-center text-sm opacity-50">
        © {new Date().getFullYear()} Rankthon. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
