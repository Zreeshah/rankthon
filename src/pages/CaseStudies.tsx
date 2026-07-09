import { useState } from "react";
import SEOHead from "@/components/SEOHead";
import Layout from "@/components/Layout";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";

import marfourFinal1 from "@/assets/marfour-final-1.webp";
import therapistNearMe from "@/assets/therapist-near-me-auckland.webp";
import eternalwigsAfterSeo from "@/assets/eternalwigs-after-seo.webp";
import roomzzzHero from "@/assets/roomzzz-hero.webp";
import blacksheepHero from "@/assets/blacksheep-hero.webp";
import cdbGsc from "@/assets/cdb-gsc-performance.jpeg";

const categories = ["All", "Local SEO", "E-commerce SEO", "Content & Technical SEO"] as const;
type Category = (typeof categories)[number];

const caseStudies = [
  {
    id: 0,
    category: "Local SEO" as Category,
    title: "International Law Firm",
    subtitle: "Immigration & Legal Services — Barcelona",
    result: "200 → 10K+ monthly visitors",
    metric: "€31,465",
    metricLabel: "Traffic Value",
    image: marfourFinal1,
    link: "/case-studies/law-firm-seo",
    featured: true,
  },
  {
    id: 1,
    category: "Local SEO" as Category,
    title: "Conscious Counselling",
    subtitle: "Therapist Practice — Auckland, NZ",
    result: "Top 5 Google ranking in 3 months",
    metric: "Top 5",
    metricLabel: "Google Ranking",
    image: therapistNearMe,
    link: "/case-studies/therapist",
    featured: false,
  },
  {
    id: 2,
    category: "E-commerce SEO" as Category,
    title: "Eternal Wigs",
    subtitle: "Premium Human Hair Wigs — UK",
    result: "£10K → £100K+ monthly sales",
    metric: "£100K+",
    metricLabel: "Monthly Revenue",
    image: eternalwigsAfterSeo,
    link: "/case-studies/eternal-wigs",
    featured: true,
  },
  {
    id: 3,
    category: "Content & Technical SEO" as Category,
    title: "Roomzzz Aparthotels",
    subtitle: "UK Hotel Brand — Multi-location",
    result: "Keyword dominance & outranked competitors",
    metric: "#1",
    metricLabel: "Top Rankings",
    image: roomzzzHero,
    link: "/case-studies/roomzzz",
    featured: false,
  },
  {
    id: 4,
    category: "Content & Technical SEO" as Category,
    title: "The Blacksheep Institute",
    subtitle: "Online Education Platform",
    result: "0 → 60K monthly visitors",
    metric: "60K",
    metricLabel: "Monthly Visitors",
    image: blacksheepHero,
    link: "/case-studies/blacksheep",
    featured: false,
  },
  {
    id: 5,
    category: "E-commerce SEO" as Category,
    title: "Custom Design Boxes",
    subtitle: "Packaging eCommerce",
    result: "340% organic traffic growth in 3 months",
    metric: "7.48K",
    metricLabel: "Clicks in 3 Months",
    image: cdbGsc,
    link: "/case-studies/custom-design-boxes",
    featured: false,
  },
];

const CaseStudies = () => {
  const [activeCategory, setActiveCategory] = useState<Category>("All");

  const filtered = activeCategory === "All"
    ? caseStudies
    : caseStudies.filter((s) => s.category === activeCategory);

  return (
    <Layout>
      <SEOHead
        title="SEO Case Studies — Real Results | Rankthon"
        description="See real SEO results from Rankthon clients. Case studies from local businesses and e-commerce brands with measurable traffic and revenue growth."
        canonical="https://rankthon.com/case-studies"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "SEO Case Studies",
          description: "Real SEO results from Rankthon clients with measurable traffic and revenue growth.",
          url: "https://rankthon.com/case-studies",
          mainEntity: {
            "@type": "ItemList",
            itemListElement: caseStudies.map((cs, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: cs.title,
              url: `https://rankthon.com${cs.link}`,
            })),
          },
        }}
      />

      {/* Hero */}
      <section className="bg-foreground py-20 md:py-28 text-background">
        <div className="container">
          <AnimatedSection className="mx-auto max-w-3xl text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
              Case Studies
            </p>
            <h1 className="mb-4 text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
              Real Results for{" "}
              <span className="text-primary">Real Businesses</span>
            </h1>
            <p className="text-lg text-background/70">
              Every number here is backed by data. See how we've helped businesses across
              industries achieve measurable growth.
            </p>
          </AnimatedSection>

          {/* Stats bar */}
          <AnimatedSection delay={0.2} className="mt-14">
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              {[
                { value: "6+", label: "Clients Served" },
                { value: "340%", label: "Avg Traffic Growth" },
                { value: "£100K+", label: "Revenue Generated" },
                { value: "150+", label: "Page 1 Rankings" },
              ].map((stat) => (
                <div key={stat.label} className="rounded-lg border border-background/10 bg-background/5 p-5 text-center">
                  <p className="text-2xl font-bold text-primary md:text-3xl">{stat.value}</p>
                  <p className="mt-1 text-xs text-background/60">{stat.label}</p>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Filter + Grid */}
      <section className="py-16 md:py-24">
        <div className="container">
          {/* Category Filters */}
          <div className="mb-12 flex flex-wrap items-center justify-center gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-300 ${
                  activeCategory === cat
                    ? "bg-primary text-primary-foreground shadow-md"
                    : "border border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground"
                }`}
              >
                {cat}
                {cat !== "All" && (
                  <span className="ml-1.5 text-xs opacity-60">
                    ({caseStudies.filter((s) => s.category === cat).length})
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Case Study Cards */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
            >
              {filtered.map((study, i) => (
                <motion.div
                  key={study.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className={study.featured ? "md:col-span-2 lg:col-span-2" : ""}
                >
                  <Link
                    to={study.link}
                    className="group block h-full overflow-hidden rounded-xl border border-border bg-card transition-all duration-300 hover:shadow-xl hover:border-primary/30"
                  >
                    {/* Image */}
                    <div className={`relative overflow-hidden ${study.featured ? "h-64 md:h-80" : "h-52 md:h-60"}`}>
                      <img
                        src={study.image}
                        alt={`${study.title} case study screenshot`}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        loading="lazy"
                        decoding="async"
                        width={600}
                        height={400}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                      {/* Metric overlay */}
                      <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                        <span className="rounded-full bg-primary/90 px-3 py-1 text-xs font-semibold text-primary-foreground backdrop-blur-sm">
                          {study.category}
                        </span>
                        <div className="text-right">
                          <p className="text-2xl font-extrabold text-primary drop-shadow-lg">{study.metric}</p>
                          <p className="text-xs text-white/70">{study.metricLabel}</p>
                        </div>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6">
                      <h2 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                        {study.title}
                      </h2>
                      <p className="mt-1 text-sm text-muted-foreground">{study.subtitle}</p>
                      <p className="mt-3 text-sm text-muted-foreground">{study.result}</p>

                      <div className="mt-4 flex items-center justify-between">
                        <span className="inline-flex items-center gap-1 text-sm font-medium text-primary">
                          View Case Study <ArrowRight className="h-3.5 w-3.5" />
                        </span>
                        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-primary opacity-0 transition-all duration-300 group-hover:opacity-100">
                          <ArrowUpRight className="h-4 w-4" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Empty state */}
          {filtered.length === 0 && (
            <div className="py-20 text-center">
              <p className="text-lg text-muted-foreground">No case studies in this category yet.</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-foreground py-20 text-background">
        <div className="container text-center">
          <AnimatedSection>
            <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">
              Want Results Like These?
            </h2>
            <p className="mb-8 text-lg opacity-70">
              Get your free SEO audit today and discover your growth potential.
            </p>
            <Button size="lg" asChild className="bg-primary text-primary-foreground hover:bg-primary/90">
              <Link to="/contact">
                Start Your Growth <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </AnimatedSection>
        </div>
      </section>
    </Layout>
  );
};

export default CaseStudies;
