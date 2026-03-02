import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import maryemAvatar from "@/assets/maryem-essadik.webp";

const testimonials = [
  {
    quote:
      "Rankthon took our local business to new heights. We now rank #1 in our city for key search terms.",
    name: "Mathew",
    role: "CEO, PGDR Locksmith",
    avatar: "",
    stars: 5,
  },
  {
    quote:
      "They are magicians. Abuzar and his team really helped our Law firm to generate 6 digits in leads — that's too in just a few months.",
    name: "Maryem Essadik",
    role: "Marfour International Law Firm",
    avatar: maryemAvatar,
    stars: 5,
  },
  {
    quote:
      "Their team is professional, proactive, and truly dedicated to delivering results. I highly recommend Rankthon for anyone looking to take their business to the next level!",
    name: "Minke Trump",
    role: "The Blacksheep Institute",
    avatar: "",
    stars: 5,
  },
  {
    quote:
      "Rankthon transformed our e-commerce store. Sales went from £10K to over £100K monthly — all through organic search. Absolutely phenomenal work.",
    name: "Funmi",
    role: "Eternal Wigs",
    avatar: "",
    stars: 5,
  },
];

const Testimonials = () => (
  <section className="py-20 md:py-28 bg-section-alt">
    <div className="container">
      <AnimatedSection className="mx-auto mb-16 max-w-2xl text-center">
        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
          Testimonials
        </p>
        <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-foreground md:text-4xl">
          What Our Clients Say
        </h2>
        <p className="text-muted-foreground">
          Discover the stories of success and trust that our clients share about
          their journey with Rankthon.
        </p>
      </AnimatedSection>

      {/* Featured testimonial */}
      <AnimatedSection className="mx-auto mb-12 max-w-3xl">
        <div className="relative rounded-2xl border border-primary/20 bg-card p-8 md:p-12 text-center shadow-lg">
          <Quote className="mx-auto mb-6 h-10 w-10 text-primary/30" />
          <blockquote className="mb-6 text-xl font-medium leading-relaxed text-foreground md:text-2xl">
            "{testimonials[0].quote}"
          </blockquote>
          <div className="flex items-center justify-center gap-1 mb-4">
            {Array.from({ length: testimonials[0].stars }).map((_, i) => (
              <Star
                key={i}
                className="h-5 w-5 fill-primary text-primary"
              />
            ))}
          </div>
          <div className="flex items-center justify-center gap-3">
            <Avatar className="h-12 w-12 border-2 border-primary/20">
              <AvatarImage src={testimonials[0].avatar} alt={testimonials[0].name} />
              <AvatarFallback className="bg-primary/10 text-primary font-bold">
                {testimonials[0].name.charAt(0)}
              </AvatarFallback>
            </Avatar>
            <div className="text-left">
              <p className="font-bold text-foreground">{testimonials[0].name}</p>
              <p className="text-sm text-muted-foreground">{testimonials[0].role}</p>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Grid of other testimonials */}
      <div className="grid gap-6 md:grid-cols-3">
        {testimonials.slice(1).map((t, i) => (
          <motion.div
            key={t.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="group rounded-xl border border-border bg-card p-6 transition-all hover:border-primary/30 hover:shadow-md"
          >
            <div className="flex items-center gap-1 mb-4">
              {Array.from({ length: t.stars }).map((_, j) => (
                <Star
                  key={j}
                  className="h-4 w-4 fill-primary text-primary"
                />
              ))}
            </div>
            <p className="mb-6 text-sm leading-relaxed text-muted-foreground italic">
              "{t.quote}"
            </p>
            <div className="flex items-center gap-3 border-t border-border pt-4">
            {t.avatar ? (
                <img src={t.avatar} alt={t.name} className="h-12 w-12 rounded-full object-cover" />
              ) : (
                <Avatar className="h-12 w-12">
                  <AvatarFallback className="bg-primary/10 text-primary text-sm font-bold">
                    {t.name.charAt(0)}
                  </AvatarFallback>
                </Avatar>
              )}
              <div>
                <p className="text-sm font-semibold text-foreground">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.role}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Testimonials;
