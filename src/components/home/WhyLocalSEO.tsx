import { motion } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";
import { MapPin } from "lucide-react";

const benefits = [
  "More calls",
  "More direction requests",
  "More website visits",
  "More booked appointments",
  "More paying customers",
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.4 } },
};

const WhyLocalSEO = () => (
  <section className="py-20 md:py-28">
    <div className="container">
      <div className="grid gap-12 md:grid-cols-2 md:items-center">
        <AnimatedSection direction="left">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
            Why Local SEO Matters
          </p>
          <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-foreground md:text-4xl">
            When Someone Searches "Near Me," They're Ready to Buy
          </h2>
          <p className="mb-6 leading-relaxed text-muted-foreground">
            Ranking in Google's local results means more than just visibility — it means connecting with customers who have buying intent, right when they need you.
          </p>
          <p className="leading-relaxed text-muted-foreground">
            Local SEO isn't about traffic for ego. It's about customers with buying intent. At Rankthon, we focus on one thing: helping you rank where it matters most — in your city.
          </p>
        </AnimatedSection>
        <motion.ul
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="space-y-4"
        >
          {benefits.map((benefit) => (
            <motion.li
              key={benefit}
              variants={itemVariants}
              className="flex items-center gap-3 rounded-lg border border-border bg-card p-4 transition-shadow hover:shadow-md"
            >
              <MapPin className="h-5 w-5 shrink-0 text-primary" />
              <span className="font-medium text-foreground">{benefit}</span>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </div>
  </section>
);

export default WhyLocalSEO;
