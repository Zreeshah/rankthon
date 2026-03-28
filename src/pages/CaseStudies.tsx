import SEOHead from "@/components/SEOHead";
import Layout from "@/components/Layout";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const caseStudies = [
  {
    id: 0,
    category: "Local SEO",
    title: "MARFOUR Law — International Law Firm",
    problem: "Limited online visibility with only 200 monthly visitors. No local search rankings for legal services in Barcelona.",
    result: "200 to 10K+ monthly visitors, €31,465 in local sales",
    metric: "€31,465",
    kpis: ["5,000% traffic growth", "€31,465 local sales revenue", "#1 local search rankings", "10K+ monthly visitors"],
    link: "/case-studies/marfour",
  },
  {
    id: 1,
    category: "Local SEO",
    title: "Conscious Counselling — Therapist in Auckland",
    problem: "Website ranked beyond top 20 for \"Therapist in Auckland.\" Minimal local visibility and client inquiries.",
    result: "Top 5 Google ranking in 3 months",
    metric: "Top 5",
    kpis: ["20+ → Top 5 ranking", "Substantial traffic increase", "More appointment bookings", "Higher GMB engagement"],
    link: "/case-studies/therapist",
  },
  {
    id: 2,
    category: "E-commerce",
    title: "Eternal Wigs — Premium Human Hair Wigs",
    problem: "Low organic traffic, poor keyword visibility, and only £10K in monthly revenue despite high-quality products.",
    result: "£10K to £100K+ monthly sales in 10 months",
    metric: "£100K+",
    kpis: ["10X revenue growth", "166% traffic increase", "Page 1 rankings", "24K+ monthly visitors"],
    link: "/case-studies/eternal-wigs",
  },
  {
    id: 3,
    category: "SEO",
    title: "Roomzzz.com — UK Hotel Brand",
    problem: "Untapped keyword opportunities and fierce competition in the UK hospitality sector.",
    result: "Keyword dominance & outranked competitors",
    metric: "#1",
    kpis: ["Keyword dominance", "Outranked competitors", "Increased organic traffic", "More bookings & revenue"],
    link: "/case-studies/roomzzz",
  },
  {
    id: 4,
    category: "SEO",
    title: "The Blacksheep — Online Education Platform",
    problem: "Brand new website with zero organic traffic in a highly saturated online education landscape.",
    result: "Zero to 60K monthly visitors",
    metric: "60K",
    kpis: ["0 → 60K monthly visitors", "Top keyword rankings", "Thriving community engagement", "Ongoing growth"],
    link: "/case-studies/blacksheep",
  },
  {
    id: 5,
    category: "E-commerce SEO",
    title: "Custom Design Boxes — Packaging eCommerce",
    problem: "Virtually invisible in search with product pages stuck on page 3+. Competing against established global packaging brands with massive domain authority.",
    result: "340% traffic growth in 3 months",
    metric: "7.48K",
    kpis: ["340% organic traffic growth", "1.5M impressions", "150+ top 20 keywords", "80+ daily clicks"],
    link: "/case-studies/custom-design-boxes",
  },
];

const CaseStudies = () => (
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

    <section className="bg-section-alt py-20 md:py-28">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">Case Studies</p>
          <h1 className="mb-4 text-4xl font-bold tracking-tight text-foreground md:text-5xl">
            Real Results for <span className="text-primary">Real Businesses</span>
          </h1>
          <p className="text-lg text-muted-foreground">
            Every number here is backed by data. See how we've helped businesses like yours grow.
          </p>
        </div>
      </div>
    </section>

    <section className="py-20 md:py-28">
      <div className="container space-y-12">
        {caseStudies.map((study) => {
          const Wrapper = study.link ? Link : "div";
          const wrapperProps = study.link ? { to: study.link } : {};
          return (
            <Wrapper key={study.id} {...wrapperProps as any} className={`block rounded-lg border border-border bg-card p-8 md:p-12 transition-shadow hover:shadow-lg ${study.link ? "cursor-pointer" : ""}`}>
              <div className="grid gap-8 md:grid-cols-3">
                <div className="md:col-span-2">
                  <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                    {study.category}
                  </span>
                  <h2 className="mt-3 text-2xl font-bold text-foreground">{study.title}</h2>
                  <p className="mt-2 text-muted-foreground"><strong>Challenge:</strong> {study.problem}</p>
                  <ul className="mt-4 space-y-2">
                    {study.kpis.map((kpi) => (
                      <li key={kpi} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                        {kpi}
                      </li>
                    ))}
                  </ul>
                  {study.link && (
                    <p className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
                      View Full Case Study <ArrowRight className="h-4 w-4" />
                    </p>
                  )}
                </div>
                <div className="flex items-center justify-center">
                  <div className="text-center">
                    <p className="text-5xl font-bold text-primary">{study.metric}</p>
                    <p className="mt-2 text-sm text-muted-foreground">{study.result}</p>
                  </div>
                </div>
              </div>
            </Wrapper>
          );
        })}
      </div>
    </section>

    <section className="bg-foreground py-20 text-background">
      <div className="container text-center">
        <h2 className="mb-4 text-3xl font-bold tracking-tight">
          Want Results Like These?
        </h2>
        <p className="mb-8 text-lg opacity-70">Get your free SEO audit today.</p>
        <Button size="lg" asChild className="bg-primary text-primary-foreground hover:bg-primary/90">
          <Link to="/contact">Start Your Growth <ArrowRight className="ml-2 h-4 w-4" /></Link>
        </Button>
      </div>
    </section>
  </Layout>
);

export default CaseStudies;
