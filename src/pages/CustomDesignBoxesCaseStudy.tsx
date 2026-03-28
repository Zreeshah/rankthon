import SEOHead from "@/components/SEOHead";
import Layout from "@/components/Layout";
import AnimatedSection from "@/components/AnimatedSection";
import ImageCarousel from "@/components/ImageCarousel";
import cdbGscPerformance from "@/assets/cdb-gsc-performance.jpeg";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight, TrendingUp, Eye, Search, BarChart3 } from "lucide-react";

const CustomDesignBoxesCaseStudy = () => (
  <Layout>
    <SEOHead
      title="Custom Design Boxes eCommerce SEO Case Study | Rankthon"
      description="How Rankthon helped Custom Design Boxes achieve 340% traffic growth, 7.48K clicks, and 1.5M impressions in just 3 months with strategic eCommerce SEO."
      canonical="https://rankthon.com/case-studies/custom-design-boxes"
      jsonLd={{
        "@context": "https://schema.org",
        "@type": "Article",
        headline: "Custom Design Boxes — 340% eCommerce Traffic Growth in 3 Months",
        author: { "@type": "Organization", name: "Rankthon" },
        publisher: { "@type": "Organization", name: "Rankthon" },
      }}
    />

    {/* Hero */}
    <section className="bg-foreground py-20 md:py-28 text-background">
      <div className="container">
        <AnimatedSection>
          <Link to="/case-studies" className="mb-6 inline-flex items-center gap-2 text-sm text-background/60 hover:text-background transition-colors">
            <ArrowLeft className="h-4 w-4" /> Back to Case Studies
          </Link>
          <span className="mb-4 inline-block rounded-full bg-primary/20 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary">
            E-commerce SEO · Packaging
          </span>
          <h1 className="mb-4 text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
            Custom Design Boxes
          </h1>
          <p className="max-w-3xl text-xl text-background/70 md:text-2xl">
            How Strategic SEO Drove 340% Traffic Growth for a Packaging Brand — In Just 90 Days
          </p>
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <div className="mt-12 grid grid-cols-2 gap-6 md:grid-cols-4">
            {[
              { icon: Search, metric: "7.48K", label: "Total Clicks" },
              { icon: Eye, metric: "1.5M", label: "Total Impressions" },
              { icon: TrendingUp, metric: "340%", label: "Traffic Growth" },
              { icon: BarChart3, metric: "150+", label: "Top 20 Keywords" },
            ].map((item) => (
              <div key={item.label} className="rounded-lg border border-background/10 bg-background/5 p-6 text-center">
                <item.icon className="mx-auto mb-2 h-6 w-6 text-primary" />
                <p className="text-3xl font-bold text-primary">{item.metric}</p>
                <p className="mt-1 text-sm text-background/60">{item.label}</p>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>

    {/* About Project */}
    <section className="py-16 md:py-24">
      <div className="container max-w-4xl">
        <AnimatedSection>
          <h2 className="mb-6 text-3xl font-bold text-foreground">About the Project</h2>
          <p className="text-lg leading-relaxed text-muted-foreground">
            Custom Design Boxes operates in the fiercely competitive custom packaging industry — a space dominated by well-funded incumbents with massive domain authority and years of established backlink profiles. Despite offering high-quality, fully customisable packaging solutions, the brand was virtually invisible in organic search. Most product and category pages languished on page 3 or beyond, leaving millions of potential impressions and buyer-intent clicks on the table.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Rankthon was engaged to architect and execute a focused 3-month SEO transformation — one that prioritised technical foundations, intent-driven keyword strategy, and sustainable authority building over quick-win tactics.
          </p>
          <div className="mt-6 grid grid-cols-3 gap-4">
            <div className="rounded-lg border border-border bg-card p-4">
              <p className="text-xs text-muted-foreground">Client</p>
              <p className="font-semibold text-foreground">Custom Design Boxes</p>
            </div>
            <div className="rounded-lg border border-border bg-card p-4">
              <p className="text-xs text-muted-foreground">Industry</p>
              <p className="font-semibold text-foreground">Custom Packaging (eCommerce)</p>
            </div>
            <div className="rounded-lg border border-border bg-card p-4">
              <p className="text-xs text-muted-foreground">Duration</p>
              <p className="font-semibold text-foreground">3 Months</p>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>

    {/* Challenge */}
    <section className="bg-section-alt py-16 md:py-24">
      <div className="container max-w-4xl">
        <AnimatedSection>
          <h2 className="mb-6 text-3xl font-bold text-foreground">The Challenge</h2>
          <p className="mb-6 text-lg leading-relaxed text-muted-foreground">
            Breaking into the first page of Google for eCommerce packaging keywords is no small feat. The competitive landscape presented several compounding obstacles:
          </p>
          <div className="space-y-4">
            {[
              "Established global competitors with massive backlink profiles and high domain authority controlled the top positions.",
              "Product pages were stuck on pages 2–4 of Google, resulting in near-zero click-through rates from organic search.",
              "The site had significant technical SEO gaps — crawlability issues, unoptimised sitemaps, and slow page load times.",
              "Product descriptions lacked keyword optimisation and failed to address buyer search intent.",
              "No structured internal linking strategy, leaving topical relevance signals fragmented across the site.",
            ].map((c) => (
              <div key={c} className="flex items-start gap-3 text-muted-foreground">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                {c}
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>

    {/* Strategy */}
    <section className="py-16 md:py-24">
      <div className="container max-w-4xl">
        <AnimatedSection>
          <h2 className="mb-6 text-3xl font-bold text-foreground">Our 3-Phase Strategy</h2>
          <div className="space-y-6">
            <div className="rounded-lg border border-border bg-card p-6">
              <h3 className="mb-3 text-xl font-semibold text-foreground">Phase 1 — Technical SEO Overhaul</h3>
              <p className="mb-3 text-muted-foreground">Before chasing rankings, we ensured search engines could properly discover and index every page on the site:</p>
              <ul className="space-y-2">
                {[
                  "Conducted an in-depth crawl audit to identify and resolve indexation blockers, orphaned pages, and redirect chains.",
                  "Rebuilt XML sitemaps with logical segmentation by product category, ensuring Google could efficiently process the full catalogue.",
                  "Resolved Core Web Vitals issues including Largest Contentful Paint (LCP) and Cumulative Layout Shift (CLS) on key landing pages.",
                  "Implemented structured data (Product schema) across all product pages to enable rich snippets in SERPs.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-muted-foreground">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-lg border border-border bg-card p-6">
              <h3 className="mb-3 text-xl font-semibold text-foreground">Phase 2 — Intent-Driven Keyword Strategy</h3>
              <p className="mb-3 text-muted-foreground">Rather than targeting broad, high-competition head terms, we built a strategy around long-tail keywords that matched real buyer intent:</p>
              <ul className="space-y-2">
                {[
                  'Mapped high-intent long-tail keywords to specific product and category pages — targeting queries like "custom printed mailer boxes wholesale" and "branded packaging for small business."',
                  "Rewrote product page copy with SEO-optimised, conversion-focused descriptions that naturally integrated target keywords without sacrificing readability.",
                  "Designed a strategic internal linking architecture that distributed page authority and reinforced topical clusters across the site.",
                  "Optimised meta titles and descriptions with compelling CTAs, resulting in measurable CTR improvements from search results.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-muted-foreground">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-lg border border-border bg-card p-6">
              <h3 className="mb-3 text-xl font-semibold text-foreground">Phase 3 — Authority & Content Building</h3>
              <p className="mb-3 text-muted-foreground">To compete with established players, we systematically built topical authority and earned trust signals:</p>
              <ul className="space-y-2">
                {[
                  "Created comprehensive content assets around packaging use-cases, industry guides, and product comparisons to establish topical authority.",
                  "Built a structured internal linking ecosystem that connected informational content to commercial product pages, guiding both users and search engines.",
                  "Earned quality backlinks from relevant industry blogs and packaging directories, steadily increasing the domain's trust profile.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-muted-foreground">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>

    {/* GSC Performance */}
    <section className="bg-section-alt py-16 md:py-24">
      <div className="container max-w-4xl">
        <AnimatedSection>
          <h2 className="mb-8 text-3xl font-bold text-foreground">Google Search Console — 3-Month Performance</h2>
          <ImageCarousel images={[{ src: cdbGscPerformance, alt: "Custom Design Boxes Google Search Console performance — 7.48K clicks, 1.5M impressions over 3 months" }]} />
        </AnimatedSection>
      </div>
    </section>

    {/* Results */}
    <section className="py-16 md:py-24">
      <div className="container max-w-4xl">
        <AnimatedSection>
          <h2 className="mb-6 text-3xl font-bold text-foreground">Measurable Results</h2>
          <div className="overflow-x-auto rounded-lg border border-border">
            <table className="w-full text-left">
              <thead className="bg-muted/50">
                <tr>
                  <th className="p-4 font-semibold text-foreground">Metric</th>
                  <th className="p-4 font-semibold text-foreground">Before</th>
                  <th className="p-4 font-semibold text-foreground">After (3 Months)</th>
                  <th className="p-4 font-semibold text-foreground">Change</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["Organic Clicks", "~1.7K / 3 months", "7.48K / 3 months", "340% ↑"],
                  ["Impressions", "~350K", "1.5M", "4.3X ↑"],
                  ["Avg. Position", "25+", "16", "Improved by 9+"],
                  ["Top 20 Keywords", "< 30", "150+", "5X ↑"],
                  ["Daily Clicks", "~20/day", "80+/day", "4X ↑"],
                  ["CTR", "< 0.2%", "0.5%", "2.5X ↑"],
                ].map((row) => (
                  <tr key={row[0]} className="border-t border-border">
                    <td className="p-4 font-medium text-foreground">{row[0]}</td>
                    <td className="p-4 text-muted-foreground">{row[1]}</td>
                    <td className="p-4 text-muted-foreground">{row[2]}</td>
                    <td className="p-4 font-semibold text-primary">{row[3]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </AnimatedSection>
      </div>
    </section>

    {/* Key Highlights */}
    <section className="bg-section-alt py-16 md:py-24">
      <div className="container max-w-4xl">
        <AnimatedSection>
          <h2 className="mb-8 text-3xl font-bold text-foreground">Key Highlights</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {[
              { title: "Ranking Breakthrough", desc: "Moved from a page-3 average to solid page-2 positions, with 150+ keywords now ranking in the top 20 across Google." },
              { title: "Consistent Growth Trajectory", desc: "Achieved a steady upward trend in daily clicks — averaging 80+ clicks per day with continuous week-over-week improvement." },
              { title: "CTR Optimisation", desc: "Improved average click-through rate to 0.5% through strategic meta description rewrites and compelling title tag structures." },
              { title: "Impression Dominance", desc: "Scaled from ~350K to 1.5M impressions, dramatically expanding the brand's visibility footprint across the packaging category." },
            ].map((item) => (
              <div key={item.title} className="rounded-lg border border-border bg-card p-6">
                <h3 className="mb-2 text-lg font-semibold text-foreground">{item.title}</h3>
                <p className="text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>

    {/* Conclusion */}
    <section className="py-16 md:py-24">
      <div className="container max-w-4xl">
        <AnimatedSection>
          <h2 className="mb-6 text-3xl font-bold text-foreground">The Takeaway</h2>
          <p className="text-lg leading-relaxed text-muted-foreground">
            This project demonstrates what happens when technical SEO, intent-driven content, and methodical authority building work together. In just 3 months, Custom Design Boxes went from being virtually invisible in search to generating consistent organic traffic, ranking for 150+ competitive keywords, and building a foundation for sustained long-term growth.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            The packaging industry is hyper-competitive, but with the right strategy and disciplined execution, even a niche brand can carve out meaningful search visibility against much larger players.
          </p>
        </AnimatedSection>
      </div>
    </section>

    {/* CTA */}
    <section className="bg-foreground py-20 text-background">
      <div className="container max-w-3xl text-center">
        <AnimatedSection>
          <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">
            Ready to Scale Your eCommerce SEO?
          </h2>
          <p className="mb-2 text-lg text-background/70">
            Whether you're in packaging, retail, or any competitive eCommerce niche — Rankthon builds SEO strategies that deliver measurable results.
          </p>
          <p className="mb-8 text-background/60">
            Let's talk about what's possible for your brand.
          </p>
          <Button size="lg" asChild className="bg-primary text-primary-foreground hover:bg-primary/90">
            <Link to="/contact">GET STARTED <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
        </AnimatedSection>
      </div>
    </section>
  </Layout>
);

export default CustomDesignBoxesCaseStudy;
