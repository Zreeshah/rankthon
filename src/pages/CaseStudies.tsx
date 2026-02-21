import SEOHead from "@/components/SEOHead";
import Layout from "@/components/Layout";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const caseStudies = [
  {
    id: 1,
    category: "Local SEO",
    title: "Multi-Location Dental Practice",
    problem: "Low visibility in local search across 5 locations with inconsistent NAP data.",
    result: "312% increase in organic traffic",
    metric: "+312%",
    kpis: ["312% traffic increase", "47 keywords in top 3", "5x more appointment bookings"],
  },
  {
    id: 2,
    category: "E-commerce",
    title: "Shopify Fashion Brand",
    problem: "Thin product descriptions, poor site architecture, and zero organic revenue strategy.",
    result: "$1.2M in additional annual revenue",
    metric: "$1.2M",
    kpis: ["$1.2M revenue lift", "180% organic traffic growth", "45% conversion rate increase"],
  },
  {
    id: 3,
    category: "Local SEO",
    title: "Home Services Company",
    problem: "Not ranking for any local keywords despite being established for 10+ years.",
    result: "47 keywords in top 3 positions within 6 months",
    metric: "47 #1-3",
    kpis: ["47 top-3 keywords", "280% lead increase", "Local Pack placement in 3 cities"],
  },
  {
    id: 4,
    category: "E-commerce",
    title: "WooCommerce Health Brand",
    problem: "Site migration caused 60% traffic drop. No recovery plan in place.",
    result: "Full traffic recovery + 40% growth in 4 months",
    metric: "+140%",
    kpis: ["Full traffic recovery", "40% growth beyond baseline", "200+ pages re-indexed"],
  },
];

const CaseStudies = () => (
  <Layout>
    <SEOHead
      title="SEO Case Studies — Real Results | Rankthon"
      description="See real SEO results from Rankthon clients. Case studies from local businesses and e-commerce brands with measurable traffic and revenue growth."
      canonical="https://rankthon.com/case-studies"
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
        {caseStudies.map((study) => (
          <div key={study.id} className="rounded-lg border border-border bg-card p-8 md:p-12">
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
              </div>
              <div className="flex items-center justify-center">
                <div className="text-center">
                  <p className="text-5xl font-bold text-primary">{study.metric}</p>
                  <p className="mt-2 text-sm text-muted-foreground">{study.result}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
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
