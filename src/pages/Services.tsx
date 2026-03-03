import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import SEOHead from "@/components/SEOHead";
import Layout from "@/components/Layout";
import {
  MapPin,
  ShoppingCart,
  Code,
  FileText,
  Link2,
  ArrowRight,
  CheckCircle,
} from "lucide-react";

const servicesData = [
  {
    id: "local-seo",
    icon: MapPin,
    title: "Local SEO",
    tagline: "Dominate Your Local Market",
    description:
      "We help local businesses rank in Google's Local Pack, Maps, and organic results for high-intent local searches. From Google Business Profile optimization to city-specific landing pages, we cover every angle.",
    features: [
      "Google Business Profile optimization & management",
      "Local citation building & NAP consistency",
      "City-targeted landing page creation",
      "Local link building & community outreach",
      "Review generation & reputation management",
      "Local keyword research & competitor analysis",
    ],
  },
  {
    id: "ecommerce-seo",
    icon: ShoppingCart,
    title: "E-commerce SEO",
    tagline: "Scale Your Online Revenue",
    description:
      "Platform-specific SEO strategies for Shopify, WooCommerce, Magento, and custom e-commerce stores. We optimize product pages, categories, and site architecture for maximum organic revenue.",
    features: [
      "Product & category page optimization",
      "Shopify & WooCommerce expertise",
      "Schema markup for rich snippets",
      "Site architecture & internal linking",
      "Conversion rate optimization (CRO)",
      "Competitor & market gap analysis",
    ],
  },
  {
    id: "technical-seo",
    icon: Code,
    title: "WordPress & Technical SEO",
    tagline: "Fix What's Holding You Back",
    description:
      "Comprehensive technical audits and WordPress-specific optimizations. We fix Core Web Vitals, crawlability, indexation, and site speed issues that prevent your site from ranking.",
    features: [
      "Core Web Vitals optimization",
      "Site speed & performance audits",
      "Crawl budget optimization",
      "Structured data implementation",
      "WordPress security & performance",
      "Migration & redesign SEO support",
    ],
  },
  {
    id: "gmb-optimization",
    icon: MapPin,
    title: "Google Business Profile Optimization",
    tagline: "Dominate the Map Pack",
    description:
      "Your Google Business Profile is the most powerful local ranking asset you own. We optimize every ranking factor to increase visibility, boost rankings, and turn profile views into real leads.",
    features: [
      "Profile setup, verification & category strategy",
      "Business description & service optimization",
      "Image & media geo-tagging guidance",
      "Google Posts & Q&A optimization",
      "Review generation & reputation strategy",
      "Competitive positioning & ongoing support",
    ],
    link: "/services/gmb-optimization",
  },
  {
    id: "content",
    icon: FileText,
    title: "Content & Link Building",
    tagline: "Earn Authority & Rankings",
    description:
      "Strategic content creation and ethical link building that establishes your brand as an authority. We create content that ranks, converts, and earns high-quality backlinks.",
    features: [
      "SEO content strategy & editorial calendar",
      "Blog posts, guides & pillar content",
      "Digital PR & outreach campaigns",
      "Guest posting & niche edits",
      "Local citation & directory submissions",
      "Content audits & refresh strategy",
    ],
  },
];

const Services = () => (
  <Layout>
    <SEOHead
      title="SEO Services — Local SEO, E-commerce & Technical | Rankthon"
      description="Comprehensive SEO services including Local SEO, E-commerce SEO, Technical SEO, and Content & Link Building. Get measurable results for your business."
      canonical="https://rankthon.com/services"
      jsonLd={{
        "@context": "https://schema.org",
        "@type": "Service",
        provider: { "@type": "Organization", name: "Rankthon", url: "https://rankthon.com" },
        name: "SEO Services",
        description: "Comprehensive SEO services including Local SEO, E-commerce SEO, Technical SEO, and Content & Link Building.",
        url: "https://rankthon.com/services",
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "SEO Services",
          itemListElement: servicesData.map((s) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: s.title, description: s.description },
          })),
        },
      }}
    />

    {/* Hero */}
    <section className="bg-section-alt py-20 md:py-28">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
            Our Services
          </p>
          <h1 className="mb-4 text-4xl font-bold tracking-tight text-foreground md:text-5xl">
            SEO Strategies That Drive <span className="text-primary">Real Growth</span>
          </h1>
          <p className="text-lg text-muted-foreground">
            Whether you're a local business or a global e-commerce brand, we have the expertise to grow your organic presence.
          </p>
        </div>
      </div>
    </section>

    {/* Services Detail */}
    {servicesData.map((service, i) => (
      <section
        key={service.id}
        id={service.id}
        className={`py-20 md:py-28 ${i % 2 === 1 ? "bg-section-alt" : ""}`}
      >
        <div className="container">
          <div className="grid gap-12 md:grid-cols-2 md:items-center">
            <div className={i % 2 === 1 ? "md:order-2" : ""}>
              <service.icon className="mb-4 h-10 w-10 text-primary" />
              <p className="mb-1 text-sm font-semibold uppercase tracking-widest text-primary">
                {service.tagline}
              </p>
              <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground">
                {service.title}
              </h2>
              <p className="mb-6 leading-relaxed text-muted-foreground">
                {service.description}
              </p>
              <Button asChild>
                <Link to={service.link || "/contact"}>
                  Get Started <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
            <div className={i % 2 === 1 ? "md:order-1" : ""}>
              <ul className="space-y-3">
                {service.features.map((f) => (
                  <li key={f} className="flex items-start gap-3">
                    <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                    <span className="text-muted-foreground">{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    ))}

    {/* CTA */}
    <section className="bg-foreground py-20 text-background">
      <div className="container text-center">
        <h2 className="mb-4 text-3xl font-bold tracking-tight">
          Not Sure Which Service You Need?
        </h2>
        <p className="mb-8 text-lg opacity-70">
          Get a free SEO audit and we'll recommend the best strategy for your business.
        </p>
        <Button size="lg" asChild className="bg-primary text-primary-foreground hover:bg-primary/90">
          <Link to="/contact">
            Get Your Free Audit <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </div>
    </section>
  </Layout>
);

export default Services;
