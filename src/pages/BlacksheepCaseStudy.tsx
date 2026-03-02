import SEOHead from "@/components/SEOHead";
import Layout from "@/components/Layout";
import AnimatedSection from "@/components/AnimatedSection";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight, TrendingUp, Users, BookOpen } from "lucide-react";
import blacksheepHero from "@/assets/blacksheep-hero.webp";

const BlacksheepCaseStudy = () => (
  <Layout>
    <SEOHead
      title="The Blacksheep SEO Case Study — Zero to 60K Monthly Visitors | Rankthon"
      description="See how Rankthon took The Blacksheep from zero to 60K monthly visitors with comprehensive SEO strategies for online education."
      canonical="https://rankthon.com/case-studies/blacksheep"
      jsonLd={{
        "@context": "https://schema.org",
        "@type": "Article",
        headline: "The Blacksheep – A Journey from Zero to 60K Monthly Visitors",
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
            SEO · Online Education
          </span>
          <h1 className="mb-4 text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
            The Blacksheep
          </h1>
          <p className="max-w-3xl text-xl text-background/70 md:text-2xl">
            A Journey from Zero to 60K Monthly Visitors
          </p>
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <div className="mt-12 grid grid-cols-3 gap-6">
            {[
              { icon: Users, metric: "60K", label: "Monthly Visitors" },
              { icon: TrendingUp, metric: "0 → 60K", label: "Traffic Growth" },
              { icon: BookOpen, metric: "Top", label: "Keyword Rankings" },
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
            <img src={blacksheepHero} alt="The Black Sheep Institute website screenshot" className="w-full object-cover" loading="lazy" />
          </div>
        </AnimatedSection>
      </div>
    </section>

    {/* About */}
    <section className="py-16 md:py-24">
      <div className="container max-w-4xl">
        <AnimatedSection>
          <h2 className="mb-6 text-3xl font-bold text-foreground">Introduction</h2>
          <p className="text-lg leading-relaxed text-muted-foreground">
            The Blacksheep is an innovative online education platform that offers diverse courses and fosters a strong sense of community among its members. Their mission is to provide top-quality education while creating a supportive environment for learners to connect, collaborate, and grow together. As a specialized SEO digital marketing agency, we were entrusted with the task of elevating The Blacksheep's online visibility, driving organic traffic, and increasing user engagement.
          </p>
          <div className="mt-6 grid grid-cols-3 gap-4">
            <div className="rounded-lg border border-border bg-card p-4">
              <p className="text-xs text-muted-foreground">Project Name</p>
              <p className="font-semibold text-foreground">The Blacksheep</p>
            </div>
            <div className="rounded-lg border border-border bg-card p-4">
              <p className="text-xs text-muted-foreground">Location</p>
              <p className="font-semibold text-foreground">Netherlands</p>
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
              { title: "Starting from Ground Zero", desc: "When we began working with The Blacksheep, the website had minimal organic traffic, as it was relatively new and struggling to compete in a highly saturated online education landscape." },
              { title: "Keyword Competition", desc: "The online education niche is highly competitive, with established players dominating search engine rankings for relevant keywords. We needed to identify untapped opportunities and target high-conversion keywords." },
              { title: "Engagement Enhancement", desc: "Apart from increasing traffic, The Blacksheep also aimed to boost user engagement on their course pages and within their community, fostering an active and vibrant learning atmosphere." },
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
              { title: "Niche & Keyword Research", desc: "Thorough research was conducted to identify niche-specific trends and potential areas of growth. We delved into the interests and pain points of the target audience to devise data-driven content strategies." },
              { title: "SEO Content Writing & Posting", desc: "Our team of skilled writers crafted engaging and SEO-optimized content that catered to the audience's needs. We focused on creating informative blog posts, course descriptions, and community engagement articles." },
              { title: "On-Page SEO & WordPress Optimization", desc: "Every aspect of The Blacksheep's website was optimized for search engines. From meta tags, headers, and URLs to internal linking, we ensured that every on-page element contributed to enhanced visibility." },
              { title: "Technical Analysis & Optimization", desc: "We conducted a comprehensive technical SEO audit to identify and fix any underlying issues that might hinder the website's performance. Page load times, mobile-friendliness, and other technical factors were optimized for a seamless user experience." },
              { title: "Off-Page SEO & Link Building", desc: "Through ethical and white-hat link-building techniques, we built a network of authoritative backlinks that bolstered The Blacksheep's domain authority and search engine rankings." },
              { title: "Sales-Oriented Approach", desc: "In addition to boosting organic traffic, we implemented strategies to optimize the website's sales funnel and conversion paths, ensuring that the increased traffic led to tangible results." },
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
          <p className="mb-6 text-muted-foreground">The collaboration between The Blacksheep and our digital marketing agency yielded exceptional results:</p>
          <div className="space-y-6">
            {[
              { title: "Traffic Surge", desc: "From a humble start, we successfully propelled The Blacksheep to a remarkable milestone, achieving 60K unique visitors per month within a year." },
              { title: "Keyword Rankings", desc: "Our diligent efforts led to The Blacksheep securing top rankings for several highly competitive keywords, enhancing their visibility and drawing in targeted traffic." },
              { title: "Community Engagement", desc: "By diverting traffic strategically to their course pages and community sections, we amplified user engagement and nurtured a thriving learning community." },
              { title: "Ongoing Success", desc: "Our partnership with The Blacksheep is ongoing, and we continue to refine and strengthen our SEO strategies to maintain their impressive growth trajectory." },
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
            The journey with The Blacksheep has been a testament to the power of comprehensive SEO strategies in driving organic traffic and fostering user engagement. By combining niche research, keyword optimization, content creation, technical analysis, and sales-oriented tactics, we succeeded in positioning The Blacksheep as a formidable contender in the online education industry. We look forward to continuing our partnership and achieving even greater milestones together.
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

export default BlacksheepCaseStudy;
