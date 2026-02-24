import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import SEOHead from "@/components/SEOHead";
import Layout from "@/components/Layout";
import AnimatedSection from "@/components/AnimatedSection";
import CountUp from "@/components/CountUp";
import ClientBanner from "@/components/ClientBanner";
import heroBg from "@/assets/hero-bg.jpg";
import {
  MapPin,
  ShoppingCart,
  Code,
  FileText,
  ArrowRight,
  TrendingUp,
  Target,
  BarChart3,
  Users,
  CheckCircle,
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

const services = [
  {
    icon: MapPin,
    title: "Local SEO",
    description:
      "Dominate your local market with Google Business Profile optimization, local citations, and city-targeted landing pages.",
    href: "/services#local-seo",
  },
  {
    icon: ShoppingCart,
    title: "E-commerce SEO",
    description:
      "Scale your online store's organic revenue with platform-specific strategies for Shopify, WooCommerce, and more.",
    href: "/services#ecommerce-seo",
  },
  {
    icon: Code,
    title: "Technical SEO",
    description:
      "Fix what's holding your site back — Core Web Vitals, site architecture, crawlability, and indexation issues.",
    href: "/services#technical-seo",
  },
  {
    icon: FileText,
    title: "Content & Link Building",
    description:
      "Earn authority with strategic content and high-quality backlinks that move the needle on rankings.",
    href: "/services#content",
  },
];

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
  { step: "01", title: "Audit & Discovery", description: "We analyze your current SEO landscape, competitors, and opportunities." },
  { step: "02", title: "Strategy & Roadmap", description: "A custom plan targeting high-impact keywords and technical fixes." },
  { step: "03", title: "Execute & Optimize", description: "We implement on-page, off-page, and technical improvements." },
  { step: "04", title: "Report & Scale", description: "Monthly reporting with clear KPIs and scaling recommendations." },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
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
        title="Rankthon — Data-Driven SEO for Local & E-commerce Businesses"
        description="Rankthon delivers measurable SEO results for local businesses and e-commerce brands. Get more traffic, leads, and revenue with proven strategies."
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
              Rank Higher. <span className="text-primary">Convert More.</span>{" "}
              Grow Faster.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mx-auto mb-8 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl"
            >
              We build data-driven SEO strategies for local businesses and
              e-commerce brands that deliver measurable traffic, leads, and
              revenue growth.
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
      <section className="border-b border-border bg-foreground text-background">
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

      {/* Services */}
      <section className="py-20 md:py-28" id="services">
        <div className="container">
          <AnimatedSection className="mx-auto mb-16 max-w-2xl text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
              What We Do
            </p>
            <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-foreground md:text-4xl">
              SEO Services That Move the Needle
            </h2>
            <p className="text-muted-foreground">
              We focus on the strategies that actually drive business growth — not
              vanity metrics.
            </p>
          </AnimatedSection>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="grid gap-8 md:grid-cols-2"
          >
            {services.map((service) => (
              <motion.div key={service.title} variants={itemVariants}>
                <Link
                  to={service.href}
                  className="group flex flex-col rounded-lg border border-border bg-card p-8 transition-all hover:border-primary/40 hover:shadow-lg hover:-translate-y-1 duration-300"
                >
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: -5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <service.icon className="mb-4 h-8 w-8 text-primary" />
                  </motion.div>
                  <h3 className="mb-2 text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                  <span className="mt-4 inline-flex items-center text-sm font-medium text-primary opacity-0 transition-opacity group-hover:opacity-100">
                    Learn more <ArrowRight className="ml-1 h-3 w-3" />
                  </span>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-section-alt py-20 md:py-28">
        <div className="container">
          <AnimatedSection className="mx-auto mb-16 max-w-2xl text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
              Our Process
            </p>
            <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-foreground md:text-4xl">
              A Proven System for SEO Growth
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
                <h3 className="mt-2 text-lg font-bold text-foreground">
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

      {/* Case Studies Teaser */}
      <section className="py-20 md:py-28">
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

      {/* Trust / Why Us */}
      <section className="bg-section-alt py-20 md:py-28">
        <div className="container">
          <div className="grid gap-12 md:grid-cols-2 md:items-center">
            <AnimatedSection direction="left">
              <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
                Why Rankthon
              </p>
              <h2 className="mb-6 text-3xl font-extrabold tracking-tight text-foreground md:text-4xl">
                Your Growth Partner, Not Just Another Agency
              </h2>
              <ul className="space-y-4">
                {[
                  "Transparent reporting with real-time dashboards",
                  "No long-term contracts — results keep you",
                  "Dedicated account manager for every client",
                  "Proven track record across 150+ businesses",
                  "Focus on ROI, not just rankings",
                ].map((item, i) => (
                  <motion.li
                    key={item}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.4 }}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                    <span className="text-muted-foreground">{item}</span>
                  </motion.li>
                ))}
              </ul>
            </AnimatedSection>
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4"
            >
              {[
                { icon: TrendingUp, label: "Traffic Growth" },
                { icon: Target, label: "Keyword Rankings" },
                { icon: BarChart3, label: "Revenue Impact" },
                { icon: Users, label: "Lead Generation" },
              ].map((item) => (
                <motion.div
                  key={item.label}
                  variants={itemVariants}
                  whileHover={{ scale: 1.05, borderColor: "hsl(224 85% 60% / 0.4)" }}
                  className="flex flex-col items-center rounded-lg border border-border bg-card p-6 text-center transition-shadow hover:shadow-md"
                >
                  <item.icon className="mb-3 h-8 w-8 text-primary" />
                  <span className="text-sm font-semibold text-foreground">
                    {item.label}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative bg-foreground py-20 text-background md:py-28">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fillRule='evenodd'%3E%3Cg fill='%23ffffff' fillOpacity='0.1'%3E%3Ccircle cx='7' cy='7' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
        <div className="container relative z-10">
          <AnimatedSection className="mx-auto max-w-2xl text-center">
            <h2 className="mb-4 text-3xl font-extrabold tracking-tight md:text-4xl">
              Ready to Grow Your Organic Traffic?
            </h2>
            <p className="mb-8 text-lg opacity-70">
              Get a free, no-obligation SEO audit and discover exactly what's
              holding your website back.
            </p>
            <Button
              size="lg"
              asChild
              className="bg-primary text-primary-foreground hover:bg-primary/90"
            >
              <Link to="/contact">
                Claim Your Free SEO Audit
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </AnimatedSection>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
