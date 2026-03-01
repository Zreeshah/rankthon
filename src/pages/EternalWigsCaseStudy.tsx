import SEOHead from "@/components/SEOHead";
import Layout from "@/components/Layout";
import AnimatedSection from "@/components/AnimatedSection";
import ImageCarousel from "@/components/ImageCarousel";
import eternalwigsAfterSeo from "@/assets/eternalwigs-after-seo.webp";
import eternalwigsSalesComparison from "@/assets/eternalwigs-sales-comparison.webp";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight, TrendingUp, ShoppingCart, Users, BarChart3 } from "lucide-react";

const EternalWigsCaseStudy = () => (
  <Layout>
    <SEOHead
      title="Eternal Wigs SEO Case Study — £10K to £100K in 10 Months | Rankthon"
      description="See how Rankthon helped Eternal Wigs grow from £10K to £100K+ in monthly sales and 24K+ visitors with Ecommerce & Local SEO."
      canonical="https://rankthon.com/case-studies/eternal-wigs"
      jsonLd={{
        "@context": "https://schema.org",
        "@type": "Article",
        headline: "From £10K to £100K in Online Organic Sales in Just 10 Months",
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
            E-commerce SEO · Wigs
          </span>
          <h1 className="mb-4 text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
            Eternal Wigs
          </h1>
          <p className="max-w-3xl text-xl text-background/70 md:text-2xl">
            From £10K to £100K in Online Organic Sales in Just 10 Months
          </p>
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <div className="mt-12 grid grid-cols-2 gap-6 md:grid-cols-4">
            {[
              { icon: ShoppingCart, metric: "£100K+", label: "Monthly Sales" },
              { icon: TrendingUp, metric: "10X", label: "Revenue Growth" },
              { icon: Users, metric: "24K+", label: "Monthly Visitors" },
              { icon: BarChart3, metric: "Page 1", label: "Google Rankings" },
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
          <h2 className="mb-6 text-3xl font-bold text-foreground">About Project</h2>
          <p className="text-lg leading-relaxed text-muted-foreground">
            Eternal Wigs, a premium human hair wig brand, approached Rankthon in December 2023 with a clear goal: to enhance their online presence, drive more traffic, and significantly increase sales. At the time, their monthly revenue was around £10,000, and their website traffic stood at 9,000 visitors per month. Within 10 months, Rankthon's expert SEO strategies helped Eternal Wigs surpass £100,000+ in monthly sales and grow website traffic to over 24,000 visitors per month.
          </p>
          <div className="mt-6 grid grid-cols-3 gap-4">
            <div className="rounded-lg border border-border bg-card p-4">
              <p className="text-xs text-muted-foreground">Client</p>
              <p className="font-semibold text-foreground">Eternal Wigs by Funmi</p>
            </div>
            <div className="rounded-lg border border-border bg-card p-4">
              <p className="text-xs text-muted-foreground">Industry</p>
              <p className="font-semibold text-foreground">Luxury Human Hair Wigs</p>
            </div>
            <div className="rounded-lg border border-border bg-card p-4">
              <p className="text-xs text-muted-foreground">Duration</p>
              <p className="font-semibold text-foreground">10 Months (Dec 2023 – Oct 2024)</p>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>

    {/* After Starting SEO */}
    <section className="bg-section-alt py-16 md:py-24">
      <div className="container max-w-4xl">
        <AnimatedSection>
          <h2 className="mb-8 text-3xl font-bold text-foreground">After Starting The SEO Campaign</h2>
          <ImageCarousel images={[{ src: eternalwigsAfterSeo, alt: "Eternal Wigs Google Search Console performance comparison Dec 2023 vs Oct 2024" }]} />
        </AnimatedSection>
      </div>
    </section>

    {/* Challenges */}
    <section className="py-16 md:py-24">
      <div className="container max-w-4xl">
        <AnimatedSection>
          <h2 className="mb-6 text-3xl font-bold text-foreground">Challenges We Faced</h2>
          <div className="space-y-4">
            {[
              "Low organic traffic despite high-quality products.",
              "Poor visibility for high-intent keywords in Ecommerce SEO.",
              "Limited local search presence, missing potential local buyers.",
              "Ineffective product descriptions and category structures for SEO.",
              "Competitors dominating search engine rankings.",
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
    <section className="bg-section-alt py-16 md:py-24">
      <div className="container max-w-4xl">
        <AnimatedSection>
          <h2 className="mb-6 text-3xl font-bold text-foreground">Our SEO Strategy: A Two-Pronged Approach</h2>

          <div className="space-y-6">
            <div className="rounded-lg border border-border bg-card p-6">
              <h3 className="mb-3 text-xl font-semibold text-foreground">1. Ecommerce SEO: Scaling Online Sales</h3>
              <p className="mb-3 text-muted-foreground">To drive organic traffic and increase conversions, we implemented a robust Ecommerce SEO strategy:</p>
              <ul className="space-y-2">
                {[
                  "Keyword Research & Optimization: Identified high-intent keywords like \"best human hair wigs UK,\" \"luxury wigs for women,\" and \"lace front wigs online.\" Optimized product pages, categories, and blogs with these keywords.",
                  "SEO-Optimized Product Descriptions: Revamped all product descriptions with engaging, keyword-rich content that focused on user search intent and buying psychology.",
                  "Technical SEO Improvements: Enhanced site speed, mobile responsiveness, and user experience to improve rankings and reduce bounce rates.",
                  "Content Marketing & Blogging: Created informative and engaging blogs on wig maintenance, styling tips, and trends, which boosted organic rankings and attracted high-converting traffic.",
                  "Link Building & Authority Growth: Built high-quality backlinks from industry blogs, influencers, and beauty forums to enhance domain authority.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-muted-foreground">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-lg border border-border bg-card p-6">
              <h3 className="mb-3 text-xl font-semibold text-foreground">2. Local SEO: Dominating the Local Wig Market</h3>
              <p className="mb-3 text-muted-foreground">Eternal Wigs was missing out on local customers searching for premium wigs. Our Local SEO strategy fixed this by:</p>
              <ul className="space-y-2">
                {[
                  "Google My Business (GMB) Optimization: Created and optimized the Eternal Wigs Google Business Profile with updated details, product listings, and engaging posts.",
                  "Local Citations & Listings: Submitted the business to high-authority local directories, improving its visibility in local searches.",
                  "Local Keyword Targeting: Implemented keywords like \"human hair wigs near me\" and \"best lace wigs in [city]\" to capture local search traffic.",
                  "Customer Reviews & Reputation Management: Encouraged satisfied customers to leave positive reviews, boosting trust and credibility.",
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

    {/* Results Table */}
    <section className="py-16 md:py-24">
      <div className="container max-w-4xl">
        <AnimatedSection>
          <h2 className="mb-6 text-3xl font-bold text-foreground">Results — A 10-Month Growth Journey</h2>
          <div className="overflow-x-auto rounded-lg border border-border">
            <table className="w-full text-left">
              <thead className="bg-muted/50">
                <tr>
                  <th className="p-4 font-semibold text-foreground">Metric</th>
                  <th className="p-4 font-semibold text-foreground">Before (Dec 2023)</th>
                  <th className="p-4 font-semibold text-foreground">After (Oct 2024)</th>
                  <th className="p-4 font-semibold text-foreground">Growth</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["Monthly Sales", "£10,000", "£100,000+", "10X"],
                  ["Website Traffic", "9,000 visitors", "24,000+ visitors", "166%"],
                  ["Local Sales", "Minimal", "Significant Growth", "–"],
                  ["Google Ranking", "Page 3-4", "Page 1 for top keywords", "–"],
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

    {/* Sales Comparison */}
    <section className="bg-section-alt py-16 md:py-24">
      <div className="container max-w-4xl">
        <AnimatedSection>
          <h2 className="mb-8 text-3xl font-bold text-foreground">Sales Comparison</h2>
          <ImageCarousel images={[{ src: eternalwigsSalesComparison, alt: "Eternal Wigs ecommerce purchases sales comparison - £110K revenue, 933% growth" }]} />
        </AnimatedSection>
      </div>
    </section>

    {/* Conclusion */}
    <section className="py-16 md:py-24">
      <div className="container max-w-4xl">
        <AnimatedSection>
          <h2 className="mb-6 text-3xl font-bold text-foreground">Conclusion</h2>
          <p className="text-lg leading-relaxed text-muted-foreground">
            Rankthon's Ecommerce and Local SEO strategies transformed Eternal Wigs into a high-performing online brand, increasing both traffic and revenue exponentially. By focusing on keyword optimization, content marketing, technical SEO, and local visibility, we turned their business into a market leader in the luxury wig industry.
          </p>
        </AnimatedSection>
      </div>
    </section>

    {/* CTA */}
    <section className="bg-foreground py-20 text-background">
      <div className="container max-w-3xl text-center">
        <AnimatedSection>
          <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">
            Want to Achieve Similar Growth?
          </h2>
          <p className="mb-2 text-lg text-background/70">
            If you're looking to scale your Ecommerce or local business, Rankthon can help.
          </p>
          <p className="mb-8 text-background/60">
            Contact us today and let's make your business thrive online!
          </p>
          <Button size="lg" asChild className="bg-primary text-primary-foreground hover:bg-primary/90">
            <Link to="/contact">GET STARTED <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
        </AnimatedSection>
      </div>
    </section>
  </Layout>
);

export default EternalWigsCaseStudy;
