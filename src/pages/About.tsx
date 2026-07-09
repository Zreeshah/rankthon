import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import SEOHead from "@/components/SEOHead";
import Layout from "@/components/Layout";
import AnimatedSection from "@/components/AnimatedSection";
import { motion } from "framer-motion";
import Testimonials from "@/components/Testimonials";
import {
  ArrowRight,
  Award,
  Users,
  Target,
  MapPin,
  ShoppingCart,
  Search,
  BarChart3,
  TrendingUp,
  CheckCircle,
} from "lucide-react";

const journeySteps = [
  {
    step: 1,
    title: "The Beginning",
    desc: "Founded with a passion for helping local businesses get found online through data-driven SEO.",
  },
  {
    step: 2,
    title: "Specialization Begins",
    desc: "Shifted focus towards Local SEO and E-commerce SEO, building proven systems for measurable growth.",
  },
  {
    step: 3,
    title: "Expertise Solidified",
    desc: "Established as specialized SEO experts with 150+ clients served across multiple industries.",
  },
  {
    step: 4,
    title: "Your Growth Partner",
    desc: "Delivering tailored, data-driven SEO strategies that drive real revenue — not just rankings.",
  },
];

const caseStudies = [
  {
    title: "International Law Firm",
    result: "1,200% organic traffic increase in 9 months",
    category: "Local SEO",
    href: "/case-studies/law-firm-seo",
  },
  {
    title: "Conscious Counselling",
    result: "Page 1 rankings for 'therapist near me' keywords",
    category: "Local SEO",
    href: "/case-studies/therapist",
  },
  {
    title: "Eternal Wigs",
    result: "340% revenue growth through SEO-driven traffic",
    category: "E-commerce SEO",
    href: "/case-studies/eternal-wigs",
  },
  {
    title: "Roomzzz Aparthotels",
    result: "Dominated local search across multiple UK cities",
    category: "Local SEO",
    href: "/case-studies/roomzzz",
  },
  {
    title: "The Blacksheep Institute",
    result: "First page rankings within 4 months of launch",
    category: "Local SEO",
    href: "/case-studies/blacksheep",
  },
];

const About = () => (
  <Layout>
    <SEOHead
      title="About Rankthon — Meet Abuzar & the Team"
      description="Learn about Rankthon, founded by Abuzar. We're a data-driven SEO agency helping local businesses and e-commerce brands grow through proven strategies."
      canonical="https://rankthon.com/about"
      jsonLd={{
        "@context": "https://schema.org",
        "@type": "AboutPage",
        name: "About Rankthon",
        description: "Learn about Rankthon, founded by Abuzar. Data-driven SEO agency helping local businesses and e-commerce brands grow.",
        url: "https://rankthon.com/about",
        mainEntity: {
          "@type": "Organization",
          name: "Rankthon",
          url: "https://rankthon.com",
          founder: { "@type": "Person", name: "Abuzar" },
        },
      }}
    />

    {/* Hero */}
    <section className="bg-section-alt py-20 md:py-28">
      <div className="container">
        <AnimatedSection className="mx-auto max-w-3xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
            About Rankthon
          </p>
          <h1 className="mb-6 text-4xl font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl">
            Your Customers Are Searching.{" "}
            <span className="text-primary">Can They Find You?</span>
          </h1>
          <p className="mb-4 text-lg font-semibold text-foreground">
            Not Just More Traffic. More Leads. More Revenue. More Growth.
          </p>
          <p className="mb-8 text-muted-foreground leading-relaxed">
            Every day, your ideal customers search for solutions you offer — but they don't find you.
            With data-driven Local SEO and E-commerce SEO strategies, we ensure your business gets
            discovered by the right audience, driving consistent traffic, leads, and conversions.
          </p>
          <Button size="lg" asChild>
            <Link to="/contact">
              Start Your Growth Engine <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </AnimatedSection>
      </div>
    </section>

    {/* Stats */}
    <section className="py-16 md:py-20">
      <div className="container">
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {[
            { value: "150+", label: "Clients Served" },
            { value: "5+", label: "Years Experience" },
            { value: "1200%", label: "Avg Traffic Growth" },
            { value: "100%", label: "Results-Focused" },
          ].map((stat, i) => (
            <AnimatedSection key={stat.label} delay={i * 0.1} className="text-center">
              <p className="text-3xl font-extrabold text-primary md:text-4xl">{stat.value}</p>
              <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>

    {/* Founder / About */}
    <section className="bg-section-alt py-20 md:py-28">
      <div className="container">
        <div className="grid gap-12 md:grid-cols-2 md:items-center">
          <AnimatedSection direction="left">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
              Our Story
            </p>
            <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              Founded by Abuzar
            </h2>
            <p className="mb-4 leading-relaxed text-muted-foreground">
              Rankthon was built on a simple belief: SEO should be transparent, data-driven, and
              focused on what matters most — your business growth.
            </p>
            <p className="mb-4 leading-relaxed text-muted-foreground">
              With years of experience helping local businesses and e-commerce brands rank higher
              and convert more, we've developed proven systems that deliver consistent results.
            </p>
            <p className="leading-relaxed text-muted-foreground">
              We don't chase vanity metrics. Every strategy we implement is tied to real business
              outcomes: more traffic, more leads, more revenue.
            </p>
          </AnimatedSection>
          <AnimatedSection direction="right">
            <div className="grid grid-cols-1 gap-6">
              {[
                { icon: Award, title: "150+ Clients Served", desc: "Across local and e-commerce businesses" },
                { icon: Target, title: "Data-Driven Approach", desc: "Every decision backed by analytics" },
                { icon: Users, title: "Dedicated Support", desc: "A real person, not a ticketing system" },
              ].map((item) => (
                <div
                  key={item.title}
                  className="flex items-start gap-4 rounded-lg border border-border bg-card p-6 transition-shadow hover:shadow-md"
                >
                  <item.icon className="mt-0.5 h-8 w-8 shrink-0 text-primary" />
                  <div>
                    <h3 className="font-semibold text-foreground">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>

    {/* Journey Timeline */}
    <section className="py-20 md:py-28">
      <div className="container">
        <AnimatedSection className="mx-auto mb-16 max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
            Our Journey
          </p>
          <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-foreground md:text-4xl">
            Our Journey to SEO Excellence
          </h2>
          <p className="text-muted-foreground">
            From our humble beginnings to becoming your trusted SEO partner, here's how we've evolved.
          </p>
        </AnimatedSection>

        <div className="relative mx-auto max-w-3xl">
          {/* Vertical line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 -translate-x-1/2 bg-border" />

          {journeySteps.map((item, i) => {
            const isLeft = i % 2 === 0;
            return (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className={`relative mb-12 flex items-center ${
                  isLeft ? "flex-row" : "flex-row-reverse"
                }`}
              >
                {/* Card */}
                <div className={`w-5/12 ${isLeft ? "text-right pr-8" : "text-left pl-8"}`}>
                  <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
                    <h3 className="mb-2 text-lg font-bold text-foreground">
                      Step {item.step}: {item.title}
                    </h3>
                    <div className={`mb-3 h-0.5 w-8 bg-primary ${isLeft ? "ml-auto" : ""}`} />
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                </div>

                {/* Center circle */}
                <div className="absolute left-1/2 z-10 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground shadow-md">
                  {item.step}
                </div>

                {/* Spacer */}
                <div className="w-5/12" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>

    {/* Services: Local SEO & E-commerce SEO */}
    <section className="bg-section-alt py-20 md:py-28">
      <div className="container">
        <AnimatedSection className="mx-auto mb-16 max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
            What We Do
          </p>
          <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-foreground md:text-4xl">
            SEO Services That Drive Revenue
          </h2>
          <p className="text-muted-foreground">
            We specialize in two core areas — Local SEO and E-commerce SEO — delivering tailored strategies for maximum impact.
          </p>
        </AnimatedSection>

        <div className="grid gap-8 md:grid-cols-2">
          {/* Local SEO */}
          <AnimatedSection direction="left">
            <div className="h-full rounded-lg border border-border bg-card p-8 transition-shadow hover:shadow-lg">
              <MapPin className="mb-4 h-10 w-10 text-primary" />
              <h3 className="mb-3 text-2xl font-bold text-foreground">Local SEO</h3>
              <p className="mb-6 leading-relaxed text-muted-foreground">
                When someone searches "near me," they're ready to buy. We help local businesses dominate
                Google's Map Pack and local search results, driving more calls, direction requests, and walk-in customers.
              </p>
              <ul className="space-y-3">
                {[
                  "Google Business Profile optimization & management",
                  "Local keyword research & city-based landing pages",
                  "Citation building across 100+ trusted directories",
                  "On-page SEO with structured data & schema markup",
                  "Review strategy & reputation management",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Button variant="outline" asChild className="mt-6">
                <Link to="/services">
                  Learn More <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </AnimatedSection>

          {/* E-commerce SEO */}
          <AnimatedSection direction="right">
            <div className="h-full rounded-lg border border-border bg-card p-8 transition-shadow hover:shadow-lg">
              <ShoppingCart className="mb-4 h-10 w-10 text-primary" />
              <h3 className="mb-3 text-2xl font-bold text-foreground">E-commerce SEO</h3>
              <p className="mb-6 leading-relaxed text-muted-foreground">
                Stop paying for every click. We build organic traffic engines for e-commerce stores that
                drive consistent sales without relying on paid ads — turning search traffic into revenue.
              </p>
              <ul className="space-y-3">
                {[
                  "Product & category page optimization",
                  "Technical SEO for site speed & crawlability",
                  "Content strategy targeting buyer-intent keywords",
                  "Internal linking & site architecture improvements",
                  "Conversion rate optimization for organic traffic",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Button variant="outline" asChild className="mt-6">
                <Link to="/services">
                  Learn More <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>

    {/* SEO Process */}
    <section className="py-20 md:py-28">
      <div className="container">
        <AnimatedSection className="mx-auto mb-16 max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
            Our Process
          </p>
          <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-foreground md:text-4xl">
            Engineered for Results
          </h2>
        </AnimatedSection>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5"
        >
          {[
            { icon: Search, step: "01", title: "Audit & Analysis", desc: "Deep-dive into your site, competitors, and keyword opportunities." },
            { icon: Target, step: "02", title: "Strategy", desc: "Custom SEO roadmap tied to your business goals." },
            { icon: BarChart3, step: "03", title: "Execution", desc: "On-page, technical, and content optimizations." },
            { icon: TrendingUp, step: "04", title: "Optimization", desc: "Continuous refinement based on real data." },
            { icon: Award, step: "05", title: "Growth", desc: "Consistent rankings, traffic, and revenue growth." },
          ].map((item) => (
            <motion.div
              key={item.step}
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
              }}
              className="rounded-lg border border-border bg-card p-6 text-center transition-all hover:border-primary/40 hover:shadow-md"
            >
              <item.icon className="mx-auto mb-3 h-8 w-8 text-primary" />
              <p className="mb-1 text-xs font-bold uppercase tracking-widest text-primary">
                Step {item.step}
              </p>
              <h3 className="mb-2 text-lg font-bold text-foreground">{item.title}</h3>
              <p className="text-sm text-muted-foreground">{item.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>

    {/* Selected Works / Case Studies */}
    <section className="bg-section-alt py-20 md:py-28">
      <div className="container">
        <AnimatedSection className="mx-auto mb-16 max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
            Selected Works
          </p>
          <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-foreground md:text-4xl">
            Case Studies That Speak for Themselves
          </h2>
          <p className="text-muted-foreground">
            Real results from real businesses. See how we've helped our clients grow.
          </p>
        </AnimatedSection>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.08 } } }}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {caseStudies.map((cs) => (
            <motion.div
              key={cs.title}
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
              }}
            >
              <Link
                to={cs.href}
                className="group block h-full rounded-lg border border-border bg-card p-8 transition-all hover:border-primary/40 hover:shadow-lg"
              >
                <span className="mb-3 inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                  {cs.category}
                </span>
                <h3 className="mb-2 text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                  {cs.title}
                </h3>
                <p className="mb-4 text-sm text-muted-foreground">{cs.result}</p>
                <span className="inline-flex items-center text-sm font-medium text-primary">
                  View Case Study <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-10 text-center">
          <Button size="lg" variant="outline" asChild>
            <Link to="/case-studies">
              View All Case Studies <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>

    {/* Testimonials */}
    <Testimonials />

    {/* Values */}
    <section className="py-20 md:py-28">
      <div className="container">
        <AnimatedSection className="mx-auto mb-16 max-w-2xl text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground">Our Values</h2>
        </AnimatedSection>
        <div className="grid gap-8 md:grid-cols-3">
          {[
            { title: "Transparency", desc: "No smoke and mirrors. You see exactly what we do and why." },
            { title: "Results-First", desc: "We measure success by your revenue growth, not just rankings." },
            { title: "Partnership", desc: "Your success is our success. We grow together." },
          ].map((v, i) => (
            <AnimatedSection key={v.title} delay={i * 0.1}>
              <div className="h-full rounded-lg border border-border bg-card p-8 text-center transition-shadow hover:shadow-md">
                <h3 className="mb-2 text-xl font-semibold text-foreground">{v.title}</h3>
                <p className="text-muted-foreground">{v.desc}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="bg-foreground py-20 text-background">
      <div className="container text-center">
        <h2 className="mb-4 text-3xl font-bold tracking-tight">
          Ready to Start Your SEO Journey?
        </h2>
        <p className="mb-8 text-lg opacity-70">
          Book a free strategy call and see how we can help your business grow.
        </p>
        <Button size="lg" asChild className="bg-primary text-primary-foreground hover:bg-primary/90">
          <Link to="/contact">
            Get In Touch <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </div>
    </section>
  </Layout>
);

export default About;
