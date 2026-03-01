import SEOHead from "@/components/SEOHead";
import Layout from "@/components/Layout";
import AnimatedSection from "@/components/AnimatedSection";
import ImagePlaceholderCarousel from "@/components/ImagePlaceholderCarousel";
import ImageCarousel from "@/components/ImageCarousel";
import therapistBeforeAuckland from "@/assets/therapist-before-auckland.webp";
import therapistCounsellingNearMe from "@/assets/therapist-counselling-near-me.webp";
import therapistNearMeAuckland from "@/assets/therapist-near-me-auckland.webp";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight, TrendingUp, Search, MapPin } from "lucide-react";

const TherapistCaseStudy = () => (
  <Layout>
    <SEOHead
      title="Conscious Counselling SEO Case Study — Top 5 Google Rankings | Rankthon"
      description="See how Rankthon boosted Conscious Counselling to Top 5 in Google Rankings for 'Therapist in Auckland' with targeted Local SEO."
      canonical="https://rankthon.com/case-studies/therapist"
      jsonLd={{
        "@context": "https://schema.org",
        "@type": "Article",
        headline: "How Rankthon Boosted Conscious Counselling to Top 5 in Google Rankings",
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
            Local SEO · Therapy
          </span>
          <h1 className="mb-4 text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
            Conscious Counselling
          </h1>
          <p className="max-w-3xl text-xl text-background/70 md:text-2xl">
            How Rankthon Boosted Conscious Counselling to Top 5 in Google Rankings
          </p>
        </AnimatedSection>

        {/* Key Metrics */}
        <AnimatedSection delay={0.2}>
          <div className="mt-12 grid grid-cols-2 gap-6 md:grid-cols-3">
            {[
              { icon: TrendingUp, metric: "Top 5", label: "Google Ranking" },
              { icon: Search, metric: "20+ → #5", label: "Keyword Jump" },
              { icon: MapPin, metric: "Auckland", label: "Local Dominance" },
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
            Conscious Counselling, a therapy service based in Auckland, aimed to improve its online presence and attract more clients searching for therapy services. Rankthon, a specialized local SEO agency, took on the challenge to optimize the website for the major keyword: <strong>"Therapist in Auckland."</strong>
          </p>
          <div className="mt-6 grid grid-cols-3 gap-4">
            <div className="rounded-lg border border-border bg-card p-4">
              <p className="text-xs text-muted-foreground">Client</p>
              <p className="font-semibold text-foreground">Conscious Counselling</p>
            </div>
            <div className="rounded-lg border border-border bg-card p-4">
              <p className="text-xs text-muted-foreground">Industry</p>
              <p className="font-semibold text-foreground">Therapy Services</p>
            </div>
            <div className="rounded-lg border border-border bg-card p-4">
              <p className="text-xs text-muted-foreground">Location</p>
              <p className="font-semibold text-foreground">Auckland, New Zealand</p>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>

    {/* Before Starting SEO */}
    <section className="bg-section-alt py-16 md:py-24">
      <div className="container max-w-4xl">
        <AnimatedSection>
          <h2 className="mb-8 text-3xl font-bold text-foreground">Before Starting The SEO Campaign</h2>
          <ImageCarousel images={[{ src: therapistBeforeAuckland, alt: "Conscious Counselling local map rankings before SEO - avg rank 20+ in Auckland" }]} />
        </AnimatedSection>
      </div>
    </section>

    {/* Objective */}
    <section className="py-16 md:py-24">
      <div className="container max-w-4xl">
        <AnimatedSection>
          <h2 className="mb-6 text-3xl font-bold text-foreground">Objective</h2>
          <p className="text-lg leading-relaxed text-muted-foreground">
            The primary goal was to improve the search engine ranking for the keyword <strong>"Therapist in Auckland"</strong> and drive more organic traffic to the website. Initially, the website ranked beyond the <strong>top 20</strong> search results for the targeted keyword.
          </p>
        </AnimatedSection>
      </div>
    </section>

    {/* SEO Strategy */}
    <section className="bg-section-alt py-16 md:py-24">
      <div className="container max-w-4xl">
        <AnimatedSection>
          <h2 className="mb-6 text-3xl font-bold text-foreground">SEO Strategy Implemented</h2>
          <div className="space-y-6">
            <div className="rounded-lg border border-border bg-card p-6">
              <h3 className="mb-2 text-lg font-semibold text-foreground">1. Comprehensive Website Audit</h3>
              <p className="mb-3 text-muted-foreground">A detailed technical and on-page SEO audit was conducted to identify issues that hindered the site's ranking. Key aspects analyzed included:</p>
              <ul className="space-y-1">
                {["Website loading speed", "Mobile-friendliness", "Crawlability and indexability", "On-page content optimization"].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-muted-foreground">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-lg border border-border bg-card p-6">
              <h3 className="mb-2 text-lg font-semibold text-foreground">2. Keyword Research & Content Optimization</h3>
              <ul className="space-y-1">
                {[
                  "Conducted in-depth keyword research to identify high-intent search terms related to therapy services in Auckland.",
                  "Optimized key pages with relevant keywords, ensuring natural keyword placement within headings, meta descriptions, and content.",
                  "Enhanced existing blog content and created new content targeting user queries.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-muted-foreground">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-lg border border-border bg-card p-6">
              <h3 className="mb-2 text-lg font-semibold text-foreground">3. Google My Business (GMB) Optimization</h3>
              <ul className="space-y-1">
                {[
                  "Fully optimized the Google My Business listing with updated business details, services, and high-quality images.",
                  "Encouraged client reviews to enhance credibility and engagement.",
                  "Posted regular updates on GMB to improve local visibility.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-muted-foreground">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-lg border border-border bg-card p-6">
              <h3 className="mb-2 text-lg font-semibold text-foreground">4. Local Citations and Directory Listings</h3>
              <ul className="space-y-1">
                {[
                  "Listed Conscious Counselling on high-authority local directories such as Yellow Pages, Finda, Neighbourly, and Zenbu.",
                  "Ensured NAP (Name, Address, Phone) consistency across all citations.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-muted-foreground">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-lg border border-border bg-card p-6">
              <h3 className="mb-2 text-lg font-semibold text-foreground">5. Technical SEO Fixes</h3>
              <ul className="space-y-1">
                {[
                  "Improved site speed and fixed broken links.",
                  "Enhanced mobile usability for a better user experience.",
                  "Implemented schema markup to provide search engines with structured data about the business.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-muted-foreground">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-lg border border-border bg-card p-6">
              <h3 className="mb-2 text-lg font-semibold text-foreground">6. Backlink Strategy</h3>
              <ul className="space-y-1">
                {[
                  "Built high-quality backlinks from local blogs, therapy-related websites, and news portals.",
                  "Engaged in guest blogging and outreach to earn natural backlinks.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-muted-foreground">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-lg border border-border bg-card p-6">
              <h3 className="mb-2 text-lg font-semibold text-foreground">7. User Experience & Conversion Rate Optimization (CRO)</h3>
              <ul className="space-y-1">
                {[
                  "Optimized service pages with compelling content and testimonials.",
                  "Enhanced call-to-action (CTA) buttons for better lead conversion.",
                  "Improved navigation and internal linking to increase session duration.",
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

    {/* Counselling Near Me */}
    <section className="py-16 md:py-24">
      <div className="container max-w-4xl">
        <AnimatedSection>
          <h2 className="mb-8 text-3xl font-bold text-foreground">Counselling Near Me</h2>
          <ImageCarousel images={[{ src: therapistCounsellingNearMe, alt: "Conscious Counselling local map rankings - counselling services near me - avg rank 5.09" }]} />
        </AnimatedSection>
      </div>
    </section>

    {/* Results */}
    <section className="bg-section-alt py-16 md:py-24">
      <div className="container max-w-4xl">
        <AnimatedSection>
          <h2 className="mb-6 text-3xl font-bold text-foreground">Results Achieved</h2>
          <p className="mb-6 text-muted-foreground">After implementing the Local SEO strategy, Conscious Counselling saw significant improvements within <strong>3 months:</strong></p>
          <div className="space-y-4">
            {[
              { title: "Google Ranking", desc: "Improved from 20+ to Top 5 for the keyword \"Therapist in Auckland.\"" },
              { title: "Organic Traffic", desc: "A substantial increase in website visitors from local searches." },
              { title: "Lead Generation", desc: "More inquiries and appointment bookings through the website." },
              { title: "Google My Business", desc: "Increased visibility, higher engagement, and more customer reviews." },
            ].map((r) => (
              <div key={r.title} className="flex items-start gap-3 text-muted-foreground">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                <span><strong>{r.title}:</strong> {r.desc}</span>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>

    {/* Therapist Near Me Auckland */}
    <section className="py-16 md:py-24">
      <div className="container max-w-4xl">
        <AnimatedSection>
          <h2 className="mb-8 text-3xl font-bold text-foreground">Therapist Near Me Auckland</h2>
          <ImageCarousel images={[{ src: therapistNearMeAuckland, alt: "Conscious Counselling local map rankings - therapist near me Auckland - avg rank 6.72" }]} />
        </AnimatedSection>
      </div>
    </section>

    {/* Conclusion */}
    <section className="bg-section-alt py-16 md:py-24">
      <div className="container max-w-4xl">
        <AnimatedSection>
          <h2 className="mb-6 text-3xl font-bold text-foreground">Conclusion</h2>
          <p className="text-lg leading-relaxed text-muted-foreground">
            Rankthon's targeted Local SEO strategy successfully transformed the online visibility of Conscious Counselling in Auckland. By focusing on keyword optimization, technical improvements, and local SEO best practices, we helped the business secure a <strong>Top 5</strong> ranking in Google search results within a short timeframe. This case study highlights the effectiveness of a well-executed Local SEO strategy in driving business growth, enhancing online presence, and attracting potential clients.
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
            Do you want to get Same Results like Conscious Counselling for your Business?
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

export default TherapistCaseStudy;
