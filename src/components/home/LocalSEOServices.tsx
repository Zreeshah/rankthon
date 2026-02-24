import { motion } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";
import {
  MapPin,
  Search,
  FileText,
  Map,
  Building2,
  Zap,
} from "lucide-react";

const localServices = [
  {
    icon: MapPin,
    title: "Google Business Profile Optimization",
    description:
      "Complete setup, optimization, posting strategy, and ongoing management to dominate the Map Pack.",
  },
  {
    icon: Search,
    title: "Local Keyword Research",
    description:
      "We identify keywords your customers are actively searching for in your area.",
  },
  {
    icon: FileText,
    title: "On-Page SEO Optimization",
    description:
      "Optimized service pages, meta tags, internal linking, and structured data.",
  },
  {
    icon: Map,
    title: "Local Landing Pages",
    description: "City-based pages designed to rank and convert.",
  },
  {
    icon: Building2,
    title: "Citation Building & Cleanup",
    description:
      "Consistent business listings across trusted directories.",
  },
  {
    icon: Zap,
    title: "Technical SEO",
    description:
      "Speed optimization, indexing fixes, and performance improvements.",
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

const LocalSEOServices = () => (
  <section className="py-20 md:py-28">
    <div className="container">
      <AnimatedSection className="mx-auto mb-16 max-w-2xl text-center">
        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
          Our Local SEO Services
        </p>
        <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-foreground md:text-4xl">
          Everything You Need to Rank Locally
        </h2>
      </AnimatedSection>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {localServices.map((service) => (
          <motion.div
            key={service.title}
            variants={itemVariants}
            className="group flex flex-col rounded-lg border border-border bg-card p-8 transition-all hover:border-primary/40 hover:shadow-lg duration-300"
          >
            <service.icon className="mb-4 h-8 w-8 text-primary" />
            <h3 className="mb-2 text-lg font-bold text-foreground">
              {service.title}
            </h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {service.description}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </div>
  </section>
);

export default LocalSEOServices;
