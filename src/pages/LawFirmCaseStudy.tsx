import SEOHead from "@/components/SEOHead";
import Layout from "@/components/Layout";
import AnimatedSection from "@/components/AnimatedSection";
import ImagePlaceholderCarousel from "@/components/ImagePlaceholderCarousel";
import ImageCarousel from "@/components/ImageCarousel";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight, TrendingUp, Users, Euro, MapPin } from "lucide-react";
// ponytail: internal import names kept as-is; assets bundle to hashed filenames, not exposed publicly
import marfourBefore1 from "@/assets/marfour-before-1.webp";
import marfourBefore2 from "@/assets/marfour-before-2.webp";
import marfourBefore3 from "@/assets/marfour-before-3.webp";
import marfour1month1 from "@/assets/marfour-1month-1.webp";
import marfour1month2 from "@/assets/marfour-1month-2.webp";
import marfour2month1 from "@/assets/marfour-2month-1.webp";
import marfour4month1 from "@/assets/marfour-4month-1.webp";
import marfour4month2 from "@/assets/marfour-4month-2.webp";
import marfour5month1 from "@/assets/marfour-5month-1.webp";
import marfour5month2 from "@/assets/marfour-5month-2.webp";
import marfour5month3 from "@/assets/marfour-5month-3.webp";
import marfour5month4 from "@/assets/marfour-5month-4.webp";
import marfour6month1 from "@/assets/marfour-6month-1.webp";
import marfour6month2 from "@/assets/marfour-6month-2.webp";
import marfour6month3 from "@/assets/marfour-6month-3.webp";
import marfour6month4 from "@/assets/marfour-6month-4.webp";
import marfour9month1 from "@/assets/marfour-9month-1.webp";
import marfour9month2 from "@/assets/marfour-9month-2.webp";
import marfour9month3 from "@/assets/marfour-9month-3.webp";
import marfour9month4 from "@/assets/marfour-9month-4.webp";
import marfour9month5 from "@/assets/marfour-9month-5.webp";
import marfourFinal1 from "@/assets/marfour-final-1.webp";
import marfourFinal2 from "@/assets/marfour-final-2.webp";
import marfourFinal3 from "@/assets/marfour-final-3.webp";
import marfourFinal4 from "@/assets/marfour-final-4.webp";

const LawFirmCaseStudy = () => (
  <Layout>
    <SEOHead
      title="Law Firm SEO Case Study — 200 to 10K Visitors | Rankthon"
      description="See how Rankthon helped an international law firm grow from 200 to 10K monthly visitors and generate €31,465 in local sales with SEO."
      canonical="https://rankthon.com/case-studies/law-firm-seo"
      jsonLd={{
        "@context": "https://schema.org",
        "@type": "Article",
        headline: "From 200 to 10K Monthly Visitors: How an International Law Firm Skyrocketed Local Sales to €31,465 with SEO",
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
            Local SEO · Law Firm
          </span>
          <h1 className="mb-4 text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
            International Law Firm
          </h1>
          <p className="max-w-3xl text-xl text-background/70 md:text-2xl">
            From 200 to 10K Monthly Visitors: How This Law Firm Skyrocketed Local Sales to €31,465 with SEO
          </p>
        </AnimatedSection>

        {/* Key Metrics */}
        <AnimatedSection delay={0.2}>
          <div className="mt-12 grid grid-cols-2 gap-6 md:grid-cols-4">
            {[
              { icon: TrendingUp, metric: "10K+", label: "Monthly Visitors" },
              { icon: Euro, metric: "€31,465", label: "Local Sales Revenue" },
              { icon: Users, metric: "5,000%", label: "Traffic Growth" },
              { icon: MapPin, metric: "#1", label: "Local Search Rankings" },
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
            In early 2024, an international law firm, a distinguished legal practice in Spain and Portugal, sought to enhance its online presence and local client acquisition in Barcelona. Partnering with Rankthon, a leading SEO agency, the firm aimed to increase website traffic and boost local sales.
          </p>
        </AnimatedSection>
      </div>
    </section>

    {/* Before Starting SEO */}
    <section className="bg-section-alt py-16 md:py-24">
      <div className="container max-w-4xl">
        <AnimatedSection>
          <h2 className="mb-8 text-3xl font-bold text-foreground">Before Starting The SEO Campaign</h2>
          <ImageCarousel images={[
            { src: marfourBefore1, alt: "Law firm local SEO map rankings before campaign" },
            { src: marfourBefore2, alt: "Law firm organic research positions February 2024" },
            { src: marfourBefore3, alt: "Law firm keyword positions before SEO campaign" },
          ]} />
        </AnimatedSection>
      </div>
    </section>

    {/* Challenges */}
    <section className="py-16 md:py-24">
      <div className="container max-w-4xl">
        <AnimatedSection>
          <h2 className="mb-6 text-3xl font-bold text-foreground">Challenges</h2>
          <p className="mb-4 text-muted-foreground">
            Despite offering comprehensive legal services—including immigration, citizenship, real estate, corporate, and tax law—the firm faced several challenges:
          </p>
          <div className="space-y-6">
            {[
              { title: "Limited Online Visibility", desc: "The firm's website attracted minimal traffic, averaging around 200 visitors per month." },
              { title: "Underperforming Local Search Rankings", desc: "The firm struggled to appear in local search results for critical keywords related to their services in Barcelona." },
              { title: "Low Local Client Engagement", desc: "The firm experienced minimal inquiries and conversions from local clients, resulting in negligible local sales revenue." },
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

    {/* Solutions */}
    <section className="bg-section-alt py-16 md:py-24">
      <div className="container max-w-4xl">
        <AnimatedSection>
          <h2 className="mb-6 text-3xl font-bold text-foreground">Solutions</h2>
          <p className="mb-6 text-muted-foreground">To address these challenges, Rankthon implemented a multifaceted SEO strategy:</p>
          <div className="space-y-6">
            {[
              { title: "Comprehensive Website Audit and Optimization", desc: "We conducted an in-depth analysis of the firm's website to identify technical issues, improve site speed, and ensure mobile responsiveness." },
              { title: "Keyword Research and Semantic SEO", desc: "By researching relevant keywords and incorporating semantic SEO practices, we optimized content to align with user intent, enhancing search engine understanding and rankings." },
              { title: "Localized Content Creation", desc: "We developed targeted content focusing on legal services in Barcelona, including blog posts and service pages addressing local laws and regulations." },
              { title: "Google Business Profile Optimization", desc: "Enhancing the firm's Google Business Profile with accurate information, client reviews, and local citations improved local search visibility." },
              { title: "Local Link-Building Campaign", desc: "We established partnerships with local businesses and organizations, earning high-quality backlinks to strengthen the firm's local authority." },
            ].map((s) => (
              <div key={s.title} className="rounded-lg border border-border bg-card p-6">
                <h3 className="mb-2 text-lg font-semibold text-foreground">{s.title}</h3>
                <p className="text-muted-foreground">{s.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-lg border border-primary/20 bg-primary/5 p-6">
            <p className="mb-4 font-medium text-foreground">Over an eight-month period, the firm experienced significant improvements:</p>
            <ul className="space-y-2">
              <li className="flex items-start gap-2 text-muted-foreground">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                <span><strong>Website Traffic Growth:</strong> Monthly visitors increased from 200 to over 10,000, reflecting a substantial boost in online visibility.</span>
              </li>
              <li className="flex items-start gap-2 text-muted-foreground">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                <span><strong>Enhanced Local Search Rankings:</strong> The firm secured top positions in local search results for key legal services, leading to increased inquiries from potential clients in Barcelona.</span>
              </li>
              <li className="flex items-start gap-2 text-muted-foreground">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                <span><strong>Revenue Increase:</strong> Local sales revenue grew from zero to €31,465, demonstrating the effectiveness of the targeted SEO strategies.</span>
              </li>
            </ul>
          </div>
        </AnimatedSection>
      </div>
    </section>

    {/* Results After 1 Month */}
    <ResultsSection
      title="Results After 1 Month"
      subtitle="March 2024 – Content Strategy & Local SEO Rollout"
      intro="Two months into the campaign, we shifted focus from foundational fixes to aggressive content creation and local SEO. This phase marked the beginning of noticeable growth in both visibility and traffic."
      actions={[
        "Launched a targeted content strategy based on in-depth keyword research.",
        "Optimized multiple landing pages for high-intent legal service keywords.",
        "Published 7 high-quality blog posts targeting informational and local search queries.",
        "Began implementing Local SEO strategies, including creating and optimizing local listings, submitting the firm to top local citation directories, and enhancing Google Business Profile.",
      ]}
      results={[
        "Traffic grew from ~100 to 500 monthly visitors.",
        "Improved rankings for several local and informational keywords.",
        "Gained better visibility in local search results across Barcelona.",
      ]}
      images={[
        { src: marfour1month1, alt: "Law firm organic research positions February 2024" },
        { src: marfour1month2, alt: "Law firm Google Search Console performance February 2024" },
      ]}
    />

    {/* Results After 2 Months */}
    <ResultsSection
      title="Results After 2 Months"
      subtitle="April 2024 – Semantic SEO & Topic Authority Building"
      intro="By the fourth month, we focused on deepening topical relevance and authority in the immigration niche. This phase was all about content depth and semantic coverage to improve organic trust and keyword reach."
      actions={[
        "Continued publishing in-depth landing pages focused on immigration laws, visa types, and application guidance.",
        "Applied a Semantic SEO approach to cover each topic cluster holistically, using related entities, FAQs, and user-intent variations.",
        "Strengthened internal linking to build stronger content silos and improve crawlability.",
      ]}
      results={[
        "Achieved over 1,300 clicks from Google Search Console — a 2X increase in traffic since March.",
        "SEMrush underreported traffic (~700), not reflecting real-time performance.",
        "Gained stronger visibility across mid-competition immigration-related queries.",
      ]}
      images={[
        { src: marfour2month1, alt: "Law firm Google Search Console performance April 2024" },
      ]}
      alt
    />

    {/* Results After 4 Months */}
    <ResultsSection
      title="Results After 4 Months"
      subtitle="June 2024 – Semantic SEO & Topic Authority Building"
      intro="By the fourth month, we focused on deepening topical relevance and authority in the immigration niche. This phase was all about content depth and semantic coverage to improve organic trust and keyword reach."
      actions={[
        "Continued publishing in-depth landing pages focused on immigration laws, visa types, and application guidance.",
        "Applied a Semantic SEO approach to cover each topic cluster holistically, using related entities, FAQs, and user-intent variations.",
        "Strengthened internal linking to build stronger content silos and improve crawlability.",
      ]}
      results={[
        "Achieved over 2,200 clicks from Google Search Console — a 2X increase in traffic since March.",
        "SEMrush underreported traffic (~700), not reflecting real-time performance.",
        "Gained stronger visibility across mid-competition immigration-related queries.",
      ]}
      images={[
        { src: marfour4month1, alt: "Law firm SEMrush domain overview June 2024" },
        { src: marfour4month2, alt: "Law firm Google Search Console performance June 2024" },
      ]}
    />

    {/* Results After 5 Months */}
    <ResultsSection
      title="Results After 5 Months"
      subtitle="July 2024 – Traffic Momentum & Local SEO Breakthrough"
      intro="Five months in, our efforts began compounding. With consistent content creation and stronger backlink building, we saw steady traffic growth and major wins in local search visibility."
      actions={[
        "Continued publishing high-quality content, including detailed service pages and blogs.",
        "Secured authoritative backlinks through outreach and legal directories.",
        "Doubled down on Local SEO, optimizing Google Business Profile, earning local reviews, and reinforcing location-based landing pages.",
      ]}
      results={[
        "Traffic surpassed 3,400 monthly visitors.",
        "Ranked prominently for key local intent keywords in Barcelona and surrounding areas.",
        "Increased inquiries and calls from Google Maps and local search results.",
      ]}
      images={[
        { src: marfour5month1, alt: "Law firm SEMrush domain overview July 2024" },
        { src: marfour5month2, alt: "Law firm Google Search Console performance July 2024" },
        { src: marfour5month3, alt: "Law firm SEO keyword rankings July 2024" },
        { src: marfour5month4, alt: "Law firm Google Business Profile calls July 2024" },
      ]}
      alt
    />

    {/* Results After 6 Months (August) - included in timeline */}
    <ResultsSection
      title="Results After 6 Months"
      subtitle="August 2024 – Explosive Growth & Surge in Local Leads"
      intro="August marked a major turning point in the campaign. With strong topical coverage and hyper-focused Local SEO efforts, we saw the biggest jump in traffic and conversions so far."
      actions={[
        "Intensified Local SEO efforts, optimizing for location-specific queries and services.",
        "Continued building local citations and enhanced the Google Business Profile with regular updates and client interactions.",
        "Maintained steady content output to support both local and national keyword strategies.",
      ]}
      results={[
        "Traffic doubled to over 6,000 monthly visitors.",
        "Massive spike in local phone calls and form submissions, especially from Google Maps.",
        "Significant rise in sales and booked consultations, establishing the firm as a top local authority in immigration law.",
      ]}
      images={[
        { src: marfour6month1, alt: "Law firm SEMrush organic research August 2024" },
        { src: marfour6month2, alt: "Law firm Google Search Console performance August 2024" },
        { src: marfour6month3, alt: "Law firm Google Business Profile interactions August 2024" },
        { src: marfour6month4, alt: "Law firm Google Business Profile calls August 2024" },
      ]}
    />

    {/* Results After 9 Months */}
    <ResultsSection
      title="Results After 9 Months"
      subtitle="November 2024 – Topical Authority & 14K+ Traffic Milestone"
      intro="Nine months into the campaign, the firm experienced its largest performance breakthrough yet. With strategic Local SEO, authoritative content, and a strong technical foundation, we achieved exponential growth in traffic, leads, and revenue."
      actions={[
        "Continued publishing expert-level content covering Spain-specific immigration and legal topics.",
        "Strengthened internal linking to reinforce topical authority across all core service areas.",
        "Further optimized Google Business Profile and built hyper-local relevance through reviews and citations.",
      ]}
      results={[
        "Achieved over 14,000 monthly visitors, the highest to date.",
        "Sales increased to over €10,000, fueled by qualified organic leads.",
        "Significant boost in calls and inquiries from Google Maps and local search.",
        "Established the firm as a trusted topical authority in immigration law across Spain.",
      ]}
      images={[
        { src: marfour9month1, alt: "Law firm SEMrush domain overview November 2024" },
        { src: marfour9month2, alt: "Law firm Google Search Console performance November 2024" },
        { src: marfour9month3, alt: "Law firm SEMrush organic research positions November 2024" },
        { src: marfour9month4, alt: "Law firm Google Business Profile interactions November 2024" },
        { src: marfour9month5, alt: "Law firm Google Business Profile website clicks November 2024" },
      ]}
      alt
    />

    {/* Final Results */}
    <section className="py-16 md:py-24">
      <div className="container max-w-4xl">
        <AnimatedSection>
          <h2 className="mb-8 text-3xl font-bold text-foreground">Final Results</h2>
          <ImageCarousel images={[
            { src: marfourFinal1, alt: "Law firm SEMrush 10K+ organic traffic January 2025" },
            { src: marfourFinal2, alt: "Law firm local map rankings Barcelona - avg rank 2.31" },
            { src: marfourFinal3, alt: "Law firm local map pack keywords after 2 months" },
            { src: marfourFinal4, alt: "Law firm sales revenue €31,465" },
          ]} />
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
            Do you want to get Same Results like this Law Firm for your Business?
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

/* Reusable results section component */
const ResultsSection = ({
  title,
  subtitle,
  intro,
  actions,
  results,
  imageCount,
  imageLabel,
  images,
  alt = false,
}: {
  title: string;
  subtitle: string;
  intro: string;
  actions: string[];
  results: string[];
  imageCount?: number;
  imageLabel?: string;
  images?: { src: string; alt: string }[];
  alt?: boolean;
}) => (
  <section className={alt ? "bg-section-alt py-16 md:py-24" : "py-16 md:py-24"}>
    <div className="container max-w-4xl">
      <AnimatedSection>
        <h2 className="mb-2 text-3xl font-bold text-foreground">{title}</h2>
        <h3 className="mb-4 text-xl font-semibold text-primary">{subtitle}</h3>
        <p className="mb-6 text-muted-foreground">{intro}</p>

        <div className="mb-6">
          <h4 className="mb-3 text-lg font-semibold text-foreground">Key Actions Taken</h4>
          <ul className="space-y-2">
            {actions.map((a, i) => (
              <li key={i} className="flex items-start gap-2 text-muted-foreground">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                {a}
              </li>
            ))}
          </ul>
        </div>

        <div className="mb-8">
          <h4 className="mb-3 text-lg font-semibold text-foreground">Results</h4>
          <ul className="space-y-2">
            {results.map((r, i) => (
              <li key={i} className="flex items-start gap-2 text-muted-foreground">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                {r}
              </li>
            ))}
          </ul>
        </div>

        {images ? (
          <ImageCarousel images={images} />
        ) : imageCount && imageLabel ? (
          <ImagePlaceholderCarousel count={imageCount} label={imageLabel} />
        ) : null}
      </AnimatedSection>
    </div>
  </section>
);

export default LawFirmCaseStudy;
