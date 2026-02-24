import { motion } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";
import { CheckCircle } from "lucide-react";

const results = [
  "Higher rankings in Google Map Pack",
  "Increased local traffic",
  "More qualified leads",
  "Stronger brand authority",
  "Sustainable long-term growth",
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.4 } },
};

const ExpectedResults = () => (
  <section className="py-20 md:py-28">
    <div className="container">
      <div className="grid gap-12 md:grid-cols-2 md:items-center">
        <AnimatedSection direction="left">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
            What to Expect
          </p>
          <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-foreground md:text-4xl">
            What Results Can You Expect?
          </h2>
          <p className="mb-2 leading-relaxed text-muted-foreground">
            Local SEO isn't a quick trick. It's a system. And we build systems that scale.
          </p>
        </AnimatedSection>
        <motion.ul
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="space-y-4"
        >
          {results.map((item) => (
            <motion.li
              key={item}
              variants={itemVariants}
              className="flex items-center gap-3"
            >
              <CheckCircle className="h-5 w-5 shrink-0 text-primary" />
              <span className="font-medium text-foreground">{item}</span>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </div>
  </section>
);

export default ExpectedResults;
