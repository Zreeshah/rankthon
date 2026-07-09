import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import AnimatedSection from "@/components/AnimatedSection";
import marfourFinal1 from "@/assets/marfour-final-1.webp";
import blacksheepHero from "@/assets/blacksheep-hero.webp";
import eternalwigsAfterSeo from "@/assets/eternalwigs-after-seo.webp";
import roomzzzHero from "@/assets/roomzzz-hero.webp";
import therapistNearMeAuckland from "@/assets/therapist-near-me-auckland.webp";

const works = [
  {
    title: "International Law Firm",
    category: "Local SEO",
    result: "200 → 10K+ monthly visitors",
    metric: "€31,465 traffic value",
    image: marfourFinal1,
    href: "/case-studies/law-firm-seo",
    span: "lg:col-span-2 lg:row-span-2",
  },
  {
    title: "Eternal Wigs",
    category: "E-commerce SEO",
    result: "£10K → £100K+ monthly sales",
    metric: "900% revenue growth",
    image: eternalwigsAfterSeo,
    href: "/case-studies/eternal-wigs",
    span: "lg:col-span-1",
  },
  {
    title: "The Blacksheep Institute",
    category: "Content SEO",
    result: "0 → 60K monthly visitors",
    metric: "60K organic traffic",
    image: blacksheepHero,
    href: "/case-studies/blacksheep",
    span: "lg:col-span-1",
  },
  {
    title: "Roomzzz Aparthotels",
    category: "Hospitality SEO",
    result: "Multi-location visibility boost",
    metric: "Top 3 rankings",
    image: roomzzzHero,
    href: "/case-studies/roomzzz",
    span: "lg:col-span-1",
  },
  {
    title: "Conscious Counselling",
    category: "Local SEO",
    result: "#1 for 'therapist near me'",
    metric: "Auckland dominance",
    image: therapistNearMeAuckland,
    href: "/case-studies/therapist",
    span: "lg:col-span-1",
  },
];

const SelectedWorks = () => (
  <section className="py-20 md:py-28 bg-foreground text-background dark:bg-card dark:text-foreground">
    <div className="container">
      <AnimatedSection className="mb-16 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
            Selected Works
          </p>
          <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl lg:text-5xl">
            Results That Speak
            <br />
            <span className="text-primary">For Themselves.</span>
          </h2>
        </div>
        <Button variant="outline" asChild className="border-foreground/40 text-foreground bg-background hover:bg-foreground hover:text-background dark:border-border dark:text-foreground dark:hover:bg-accent">
          <Link to="/case-studies">
            All Case Studies <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </AnimatedSection>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:grid-rows-2">
        {works.map((work, i) => (
          <motion.div
            key={work.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className={`group relative overflow-hidden rounded-xl ${work.span}`}
          >
            <Link to={work.href} className="block relative h-full min-h-[280px] lg:min-h-[320px]">
              {/* Image */}
              <img
                src={work.image}
                alt={`${work.title} case study screenshot`}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
                decoding="async"
                width={600}
                height={400}
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent transition-opacity" />
              
              {/* Content */}
              <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-8">
                <span className="mb-2 inline-block w-fit rounded-full bg-primary/90 px-3 py-1 text-xs font-semibold text-primary-foreground backdrop-blur-sm">
                  {work.category}
                </span>
                <h3 className="text-xl font-bold text-white md:text-2xl">
                  {work.title}
                </h3>
                <p className="mt-1 text-sm text-white/70">{work.result}</p>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-lg font-extrabold text-primary">
                    {work.metric}
                  </span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0 -translate-x-2">
                    <ArrowUpRight className="h-5 w-5" />
                  </span>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default SelectedWorks;
