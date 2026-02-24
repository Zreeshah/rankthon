import { motion } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";
import {
  Scale,
  Stethoscope,
  Home,
  Building,
  Wrench,
  Briefcase,
} from "lucide-react";

const industries = [
  { icon: Scale, label: "Law Firms" },
  { icon: Stethoscope, label: "Medical Practices" },
  { icon: Home, label: "Home Service Companies" },
  { icon: Building, label: "Real Estate Professionals" },
  { icon: Wrench, label: "Contractors" },
  { icon: Briefcase, label: "Local Agencies" },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.4 } },
};

const WhoWeHelp = () => (
  <section className="bg-section-alt py-20 md:py-28">
    <div className="container">
      <AnimatedSection className="mx-auto mb-16 max-w-2xl text-center">
        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
          Who We Help
        </p>
        <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-foreground md:text-4xl">
          Local Service-Based Businesses That Want to Grow
        </h2>
        <p className="text-muted-foreground">
          If your customers are local — we can help you rank locally.
        </p>
      </AnimatedSection>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6"
      >
        {industries.map((item) => (
          <motion.div
            key={item.label}
            variants={itemVariants}
            whileHover={{ y: -4 }}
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
  </section>
);

export default WhoWeHelp;
