import { motion } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";
import { CheckCircle } from "lucide-react";

const reasons = [
  "Transparent reporting",
  "Clear communication",
  "Performance-focused strategy",
  "No fluff. No vanity metrics.",
  "Real ROI mindset",
];

const WhyChooseRankthon = () => (
  <section className="bg-section-alt py-20 md:py-28">
    <div className="container">
      <div className="grid gap-12 md:grid-cols-2 md:items-center">
        <AnimatedSection direction="left">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
            Why Businesses Choose Rankthon
          </p>
          <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-foreground md:text-4xl">
            We Treat Your Business Like Our Own
          </h2>
        </AnimatedSection>
        <ul className="space-y-4">
          {reasons.map((item, i) => (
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
      </div>
    </div>
  </section>
);

export default WhyChooseRankthon;
