import { motion } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";
import { Target, BarChart3, FileText, Link2, MapPin } from "lucide-react";

const differentiators = [
  {
    icon: Target,
    title: "Hyper-Local Strategy",
    description:
      "We don't do generic SEO. We build city-specific, niche-focused strategies tailored to your business and service area.",
  },
  {
    icon: MapPin,
    title: "Google Business Profile Optimization",
    description:
      "Your Google listing is your digital storefront. We optimize it for maximum visibility, engagement, and conversions.",
  },
  {
    icon: FileText,
    title: "Local Content That Converts",
    description:
      "We create localized service pages that target high-intent keywords and turn visitors into leads.",
  },
  {
    icon: Link2,
    title: "Authority & Citations",
    description:
      "We strengthen your online authority with structured citations, local backlinks, and trust signals.",
  },
  {
    icon: BarChart3,
    title: "Data-Driven Decisions",
    description:
      "Everything we do is backed by analytics, tracking, and real performance data.",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.21, 0.47, 0.32, 0.98] as const } },
};

const WhatMakesDifferent = () => (
  <section className="bg-section-alt py-20 md:py-28">
    <div className="container">
      <AnimatedSection className="mx-auto mb-16 max-w-2xl text-center">
        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
          What Makes Us Different
        </p>
        <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-foreground md:text-4xl">
          Most Agencies Talk About Rankings. We Focus on Revenue Growth.
        </h2>
      </AnimatedSection>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
      >
        {differentiators.map((item) => (
          <motion.div
            key={item.title}
            variants={itemVariants}
            className="rounded-lg border border-border bg-card p-8 transition-all hover:border-primary/40 hover:shadow-lg hover:-translate-y-1 duration-300"
          >
            <item.icon className="mb-4 h-8 w-8 text-primary" />
            <h3 className="mb-2 text-lg font-bold text-foreground">{item.title}</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">{item.description}</p>
          </motion.div>
        ))}
      </motion.div>
    </div>
  </section>
);

export default WhatMakesDifferent;
