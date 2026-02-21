import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import SEOHead from "@/components/SEOHead";
import Layout from "@/components/Layout";
import { CheckCircle, ArrowRight, Award, Users, Target } from "lucide-react";

const About = () => (
  <Layout>
    <SEOHead
      title="About Rankthon — Meet Abuzar & the Team"
      description="Learn about Rankthon, founded by Abuzar. We're a data-driven SEO agency helping local businesses and e-commerce brands grow through proven strategies."
      canonical="https://rankthon.com/about"
    />

    <section className="bg-section-alt py-20 md:py-28">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
            About Us
          </p>
          <h1 className="mb-4 text-4xl font-bold tracking-tight text-foreground md:text-5xl">
            SEO Experts Who <span className="text-primary">Care About Results</span>
          </h1>
          <p className="text-lg text-muted-foreground">
            We're not just another agency. We're your growth partner.
          </p>
        </div>
      </div>
    </section>

    <section className="py-20 md:py-28">
      <div className="container">
        <div className="grid gap-12 md:grid-cols-2 md:items-center">
          <div>
            <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground">
              Founded by Abuzar
            </h2>
            <p className="mb-4 leading-relaxed text-muted-foreground">
              Rankthon was built on a simple belief: SEO should be transparent, data-driven, and focused on what matters most — your business growth.
            </p>
            <p className="mb-4 leading-relaxed text-muted-foreground">
              With years of experience helping local businesses and e-commerce brands rank higher and convert more, we've developed proven systems that deliver consistent results.
            </p>
            <p className="leading-relaxed text-muted-foreground">
              We don't chase vanity metrics. Every strategy we implement is tied to real business outcomes: more traffic, more leads, more revenue.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6">
            {[
              { icon: Award, title: "150+ Clients Served", desc: "Across local and e-commerce businesses" },
              { icon: Target, title: "Data-Driven Approach", desc: "Every decision backed by analytics" },
              { icon: Users, title: "Dedicated Support", desc: "A real person, not a ticketing system" },
            ].map((item) => (
              <div key={item.title} className="flex items-start gap-4 rounded-lg border border-border bg-card p-6">
                <item.icon className="mt-0.5 h-8 w-8 shrink-0 text-primary" />
                <div>
                  <h3 className="font-semibold text-foreground">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>

    {/* Values */}
    <section className="bg-section-alt py-20 md:py-28">
      <div className="container">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground">
            Our Values
          </h2>
        </div>
        <div className="grid gap-8 md:grid-cols-3">
          {[
            { title: "Transparency", desc: "No smoke and mirrors. You see exactly what we do and why." },
            { title: "Results-First", desc: "We measure success by your revenue growth, not just rankings." },
            { title: "Partnership", desc: "Your success is our success. We grow together." },
          ].map((v) => (
            <div key={v.title} className="rounded-lg border border-border bg-card p-8 text-center">
              <h3 className="mb-2 text-xl font-semibold text-foreground">{v.title}</h3>
              <p className="text-muted-foreground">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="bg-foreground py-20 text-background">
      <div className="container text-center">
        <h2 className="mb-4 text-3xl font-bold tracking-tight">
          Let's Talk About Your Growth
        </h2>
        <p className="mb-8 text-lg opacity-70">
          Book a free strategy call and see how we can help.
        </p>
        <Button size="lg" asChild className="bg-primary text-primary-foreground hover:bg-primary/90">
          <Link to="/contact">Get In Touch <ArrowRight className="ml-2 h-4 w-4" /></Link>
        </Button>
      </div>
    </section>
  </Layout>
);

export default About;
