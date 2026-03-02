import SEOHead from "@/components/SEOHead";
import Layout from "@/components/Layout";
import AnimatedSection from "@/components/AnimatedSection";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight, TrendingUp, Search, Hotel } from "lucide-react";
import roomzzzHero from "@/assets/roomzzz-hero.webp";

const RoomzzzCaseStudy = () => (
  <Layout>
    <SEOHead
      title="Roomzzz.com SEO Case Study — Dominating UK Hotel Industry | Rankthon"
      description="See how Rankthon helped Roomzzz.com dominate untapped keywords and outrank competitors in the UK hotel industry with strategic SEO."
      canonical="https://rankthon.com/case-studies/roomzzz"
      jsonLd={{
        "@context": "https://schema.org",
        "@type": "Article",
        headline: "Roomzzz.com – Dominating the UK Hotel Industry with Strategic SEO",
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
            SEO · Hospitality
          </span>
          <h1 className="mb-4 text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
            Roomzzz.com
          </h1>
          <p className="max-w-3xl text-xl text-background/70 md:text-2xl">
            Dominating the UK Hotel Industry with Strategic SEO
          </p>
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <div className="mt-12 grid grid-cols-3 gap-6">
            {[
              { icon: Hotel, metric: "UK #1", label: "Hotel Brand" },
              { icon: Search, metric: "Keyword", label: "Dominance" },
              { icon: TrendingUp, metric: "↑ Traffic", label: "Organic Growth" },
            ].map((item) => (
              <div key={item.label} className="rounded-lg border border-background/10 bg-background/5 p-6 text-center">
                <item.icon className="mx-auto mb-2 h-6 w-6 text-primary" />
                <p className="text-3xl font-bold text-primary">{item.metric}</p>
                <p className="mt-1 text-sm text-background/60">{item.label}</p>
              </div>
            ))}
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.3}>
          <div className="mt-12 overflow-hidden rounded-lg border border-background/10">
            <img src={roomzzzHero} alt="Roomzzz Aparthotels website screenshot" className="w-full object-cover" loading="lazy" />
          </div>
        </AnimatedSection>
      </div>
    </section>

    {/* About */}
    <section className="py-16 md:py-24">
      <div className="container max-w-4xl">
        <AnimatedSection>
          <h2 className="mb-6 text-3xl font-bold text-foreground">About the Project</h2>
          <p className="text-lg leading-relaxed text-muted-foreground">
            Roomzzz.com, one of the largest and most prominent hotel brands in the United Kingdom, is renowned for providing exceptional hospitality experiences to travellers. As a leading digital marketing agency specialising in SEO, we were entrusted with bolstering Roomzzz.com's online presence, improving their organic search rankings, and outranking their competitors on untapped keywords. With a combination of detailed keyword research, comprehensive competitor analysis, and strategic planning, we crafted a roadmap to elevate Roomzzz.com's visibility and solidify their position as a frontrunner in the UK hotel industry.
          </p>
          <div className="mt-6 grid grid-cols-3 gap-4">
            <div className="rounded-lg border border-border bg-card p-4">
              <p className="text-xs text-muted-foreground">Project Name</p>
              <p className="font-semibold text-foreground">Roomzzz.com</p>
            </div>
            <div className="rounded-lg border border-border bg-card p-4">
              <p className="text-xs text-muted-foreground">Location</p>
              <p className="font-semibold text-foreground">United Kingdom</p>
            </div>
            <div className="rounded-lg border border-border bg-card p-4">
              <p className="text-xs text-muted-foreground">Project Year</p>
              <p className="font-semibold text-foreground">2020</p>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>

    {/* Challenges */}
    <section className="bg-section-alt py-16 md:py-24">
      <div className="container max-w-4xl">
        <AnimatedSection>
          <h2 className="mb-6 text-3xl font-bold text-foreground">Challenges</h2>
          <div className="space-y-6">
            {[
              { title: "Intense Competition", desc: "The UK hospitality sector is fiercely competitive, with numerous hotel brands vying for the attention of potential guests. Roomzzz.com needed to stand out and surpass their competitors to attract a larger audience." },
              { title: "Untapped Keyword Opportunities", desc: "While Roomzzz.com had a strong presence for some primary keywords, there were untapped opportunities that could drive additional targeted traffic and expand their customer base." },
              { title: "Effective Planning", desc: "Developing a well-defined strategy that targeted the right keywords, captured the interests of potential customers, and aligned with Roomzzz.com's brand image was crucial for success." },
            ].map((c) => (
              <div key={c.title} className="rounded-lg border border-border bg-card p-6">
                <h3 className="mb-2 text-lg font-semibold text-foreground">{c.title}</h3>
                <p className="text-muted-foreground">{c.desc}</p>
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
          <h2 className="mb-6 text-3xl font-bold text-foreground">Strategy</h2>
          <div className="space-y-6">
            {[
              { title: "Detailed Keyword Research", desc: "We conducted exhaustive keyword research to identify relevant search terms and phrases that potential guests were using. This process helped us uncover untapped keywords that competitors were overlooking." },
              { title: "Comprehensive Competitor Analysis", desc: "Analyzing Roomzzz.com's competitors provided invaluable insights into their strengths and weaknesses. By understanding their strategies, we could craft a plan to surpass them on key performance metrics." },
              { title: "Strategic Planning", desc: "Armed with the keyword research and competitor analysis, we devised a meticulously crafted plan tailored to Roomzzz.com's unique requirements. This encompassed both on-page and off-page SEO strategies." },
              { title: "On-Page Optimization", desc: "We optimized Roomzzz.com's website to align with the identified target keywords. This included optimizing meta tags, headers, URLs, and content to enhance relevance and search engine visibility." },
              { title: "Off-Page SEO & Link Building", desc: "To bolster Roomzzz.com's domain authority and credibility, we implemented a link-building campaign that targeted high-quality backlinks from authoritative sources within the hospitality industry." },
            ].map((s) => (
              <div key={s.title} className="rounded-lg border border-border bg-card p-6">
                <h3 className="mb-2 text-lg font-semibold text-foreground">{s.title}</h3>
                <p className="text-muted-foreground">{s.desc}</p>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>

    {/* Results */}
    <section className="bg-section-alt py-16 md:py-24">
      <div className="container max-w-4xl">
        <AnimatedSection>
          <h2 className="mb-6 text-3xl font-bold text-foreground">Results</h2>
          <p className="mb-6 text-muted-foreground">Our strategic SEO approach delivered outstanding outcomes for Roomzzz.com:</p>
          <div className="space-y-6">
            {[
              { title: "Keyword Dominance", desc: "Roomzzz.com achieved dominance over several untapped keywords that were previously overlooked by competitors. This expansion in keyword reach significantly increased organic traffic to their website." },
              { title: "Outranking Competitors", desc: "By targeting specific untapped keywords, Roomzzz.com successfully outranked key competitors, improving their visibility and attracting a larger share of organic search traffic." },
              { title: "Increased Organic Traffic", desc: "The combined efforts of keyword optimization and competitor analysis resulted in a substantial increase in organic traffic to Roomzzz.com, driving more potential guests to their website." },
              { title: "Positive Feedback", desc: "Roomzzz.com's management appreciated the efficacy of our plan, and the results exceeded their expectations. The enhanced visibility and rankings translated into increased bookings and revenue." },
            ].map((r) => (
              <div key={r.title} className="rounded-lg border border-border bg-card p-6">
                <h3 className="mb-2 text-lg font-semibold text-foreground">{r.title}</h3>
                <p className="text-muted-foreground">{r.desc}</p>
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
          <h2 className="mb-6 text-3xl font-bold text-foreground">Conclusion</h2>
          <p className="text-lg leading-relaxed text-muted-foreground">
            Through our strategic SEO approach, Roomzzz.com successfully established its dominance in the highly competitive UK hotel industry. We significantly enhanced their online visibility and organic traffic by leveraging untapped keyword opportunities and outranking competitors. The positive outcomes of this collaboration illustrate the power of detailed keyword research, competitor analysis, and strategic planning in shaping a brand's online success. We continue to work with Roomzzz.com to refine and strengthen their SEO strategies, ensuring they maintain their position as a leading player in the UK hospitality sector.
          </p>
        </AnimatedSection>
      </div>
    </section>

    {/* CTA */}
    <section className="bg-foreground py-20 text-background">
      <div className="container max-w-3xl text-center">
        <AnimatedSection>
          <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">
            Ready to Grow Your Business?
          </h2>
          <p className="mb-2 text-lg text-background/70">
            Do you want to get Same Results for your Business?
          </p>
          <p className="mb-8 text-background/60">
            Doesn't matter if you have any Knowledge of SEO or not.
          </p>
          <Button size="lg" asChild className="bg-primary text-primary-foreground hover:bg-primary/90">
            <Link to="/contact">GET STARTED <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
        </AnimatedSection>
      </div>
    </section>
  </Layout>
);

export default RoomzzzCaseStudy;
