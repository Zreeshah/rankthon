import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import SEOHead from "@/components/SEOHead";
import Layout from "@/components/Layout";
import AnimatedSection from "@/components/AnimatedSection";
import CountUp from "@/components/CountUp";
import ClientBanner from "@/components/ClientBanner";
import WhyLocalSEO from "@/components/home/WhyLocalSEO";
import WhatMakesDifferent from "@/components/home/WhatMakesDifferent";
import LocalSEOServices from "@/components/home/LocalSEOServices";
import WhoWeHelp from "@/components/home/WhoWeHelp";
import ExpectedResults from "@/components/home/ExpectedResults";
import WhyChooseRankthon from "@/components/home/WhyChooseRankthon";
import UrgencyCTA from "@/components/home/UrgencyCTA";
import heroBg from "@/assets/hero-bg.jpg";
import {
  ArrowRight,
  CheckCircle,
  Search,
  ClipboardCheck,
  Wrench,
  TrendingUp,
} from "lucide-react";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Rankthon",
  description:
    "Data-driven SEO agency specializing in Local SEO and E-commerce SEO strategies that deliver measurable results.",
  url: "https://rankthon.com",
  telephone: "",
  address: { "@type": "PostalAddress", addressCountry: "US" },
  sameAs: [],
  service: [
    { "@type": "Service", name: "Local SEO" },
    { "@type": "Service", name: "E-commerce SEO" },
    { "@type": "Service", name: "WordPress & Technical SEO" },
    { "@type": "Service", name: "Content & Link Building" },
  ],
};

const stats = [
  { value: "150+", label: "Clients Served" },
  { value: "3x", label: "Avg. Traffic Growth" },
  { value: "500+", label: "Keywords Ranked #1" },
  { value: "98%", label: "Client Retention" },
];

const caseStudies = [
  {
    category: "Local SEO",
    title: "MARFOUR Law — International Law Firm",
    result: "200 to 10K+ monthly visitors",
    metric: "€31,465",
    link: "/case-studies/marfour",
  },
  {
    category: "E-commerce",
    title: "Eternal Wigs — Premium Human Hair Wigs",
    result: "£10K to £100K+ monthly sales in 10 months",
    metric: "£100K+",
    link: "/case-studies/eternal-wigs",
  },
  {
    category: "SEO",
    title: "The Blacksheep — Online Education Platform",
    result: "Zero to 60K monthly visitors",
    metric: "60K",
    link: "/case-studies/blacksheep",
  },
];

const processSteps = [
  {
    step: "01",
    icon: Search,
    title: "Audit & Strategy",
    description: "We analyze your website, competitors, and local search landscape.",
  },
  {
    step: "02",
    icon: Wrench,
    title: "Optimization",
    description: "We implement on-page, technical, and local SEO improvements.",
  },
  {
    step: "03",
    icon: ClipboardCheck,
    title: "Authority Building",
    description: "We strengthen your trust signals and local presence.",
  },
  {
    step: "04",
    icon: TrendingUp,
    title: "Growth Tracking",
    description: "We monitor rankings, traffic, calls, and conversions — continuously optimizing for better results.",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.21, 0.47, 0.32, 0.98] as const },
  },
};

const Index = () => {
  return (
    <Layout>
      <SEOHead
        title="Rankthon — Data-Driven Local SEO That Drives Revenue"
        description="If your business isn't showing up on Google, your competitors are getting your customers. Rankthon helps local businesses dominate local search, generate leads, and grow revenue."
        canonical="https://rankthon.com"
        jsonLd={jsonLd}
      />

      {/* Hero Section */}
      <section
        className="relative overflow-hidden bg-hero-bg"
        style={{
          backgroundImage: `url(${heroBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-background/90" />
        <div className="container relative z-10 py-24 md:py-32 lg:py-44">
          <div className="mx-auto max-w-3xl text-center">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-4 text-sm font-semibold uppercase tracking-widest text-primary"
            >
              SEO That Drives Revenue
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="mb-6 text-4xl font-extrabold leading-tight tracking-tight text-foreground md:text-5xl lg:text-6xl text-balance"
            >
              If Your Business Isn't on Google, Your Competitors Are{" "}
              <span className="text-primary">Getting Your Customers.</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mx-auto mb-8 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl"
            >
              At Rankthon, we help local businesses dominate local search results,
              generate qualified leads, and turn online visibility into real
              revenue. We specialize in Local SEO that drives measurable growth.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.45 }}
              className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center"
            >
              <Button size="lg" asChild>
                <Link to="/contact">
                  Get Your Free SEO Audit
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link to="/case-studies">View Case Studies</Link>
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="border-b border-border bg-foreground text-background dark:bg-card dark:text-foreground">
        <div className="container py-10">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <CountUp
                  value={stat.value}
                  className="block text-3xl font-extrabold text-primary md:text-4xl"
                />
                <p className="mt-1 text-sm opacity-70">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Client Banner */}
      <ClientBanner />

      {/* Why Local SEO Matters */}
      <WhyLocalSEO />

      {/* What Makes Rankthon Different */}
      <WhatMakesDifferent />

      {/* Our Local SEO Services */}
      <LocalSEOServices />

      {/* Who We Help */}
      <WhoWeHelp />

      {/* Process */}
      <section className="py-20 md:py-28">
        <div className="container">
          <AnimatedSection className="mx-auto mb-16 max-w-2xl text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
              Our Process
            </p>
            <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-foreground md:text-4xl">
              A Proven System for Local SEO Growth
            </h2>
          </AnimatedSection>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="grid gap-8 md:grid-cols-4"
          >
            {processSteps.map((step, i) => (
              <motion.div
                key={step.step}
                variants={itemVariants}
                className="relative text-center md:text-left"
              >
                <span className="text-5xl font-black text-primary/15">
                  {step.step}
                </span>
                <step.icon className="mx-auto mt-2 h-8 w-8 text-primary md:mx-0" />
                <h3 className="mt-3 text-lg font-bold text-foreground">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
                {i < processSteps.length - 1 && (
                  <div className="hidden md:block absolute top-6 -right-4 text-primary/20">
                    <ArrowRight className="h-6 w-6" />
                  </div>
                )}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Expected Results */}
      <ExpectedResults />

      {/* Case Studies Teaser */}
      <section className="bg-section-alt py-20 md:py-28">
        <div className="container">
          <AnimatedSection className="mx-auto mb-16 max-w-2xl text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
              Results
            </p>
            <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-foreground md:text-4xl">
              Real Results for Real Businesses
            </h2>
          </AnimatedSection>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="grid gap-8 md:grid-cols-3"
          >
            {caseStudies.map((study) => (
              <motion.div
                key={study.title}
                variants={itemVariants}
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Link
                  to={study.link}
                  className="block rounded-lg border border-border bg-card p-8 cursor-pointer transition-shadow hover:shadow-lg"
                >
                  <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                    {study.category}
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-foreground">
                    {study.title}
                  </h3>
                  <p className="mt-2 text-3xl font-extrabold text-primary">
                    {study.metric}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {study.result}
                  </p>
                  <span className="mt-4 inline-flex items-center text-sm font-medium text-primary">
                    View Case Study <ArrowRight className="ml-1 h-3 w-3" />
                  </span>
                </Link>
              </motion.div>
            ))}
          </motion.div>
          <AnimatedSection delay={0.3} className="mt-12 text-center">
            <Button variant="outline" asChild>
              <Link to="/case-studies">
                View All Case Studies <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </AnimatedSection>
        </div>
      </section>

      {/* Why Businesses Choose Rankthon */}
      <WhyChooseRankthon />

      {/* Ready to Dominate CTA */}
      <section className="py-20 md:py-28">
        <div className="container">
          <AnimatedSection className="mx-auto max-w-2xl text-center">
            <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-foreground md:text-4xl">
              Ready to Dominate Your Local Market?
            </h2>
            <p className="mb-8 text-lg text-muted-foreground">
              If you're serious about growth, it's time to invest in visibility.
              Let Rankthon help you rank higher, get more leads, and grow
              consistently.
            </p>
            <Button size="lg" asChild>
              <Link to="/contact">
                Get Your Free SEO Audit
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </AnimatedSection>
        </div>
      </section>

      {/* Urgency CTA */}
      <UrgencyCTA />
    </Layout>
  );
};

export default Index;
