import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import AnimatedSection from "@/components/AnimatedSection";
import { ArrowRight } from "lucide-react";

const UrgencyCTA = () => (
  <section className="bg-foreground py-20 text-background dark:bg-card dark:text-foreground md:py-28">
    <div className="container">
      <AnimatedSection className="mx-auto max-w-2xl text-center">
        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
          One Last Thing
        </p>
        <h2 className="mb-4 text-3xl font-extrabold tracking-tight md:text-4xl">
          Your Competitors Are Investing in Local SEO Right Now
        </h2>
        <p className="mb-4 text-lg opacity-70">
          Every day you wait is revenue lost. The question isn't whether Local SEO works — the question is, will your business benefit from it, or your competitor's?
        </p>
        <p className="mb-8 text-lg font-semibold text-primary">
          📈 Let's build your local authority.
        </p>
        <Button
          size="lg"
          asChild
          className="bg-primary text-primary-foreground hover:bg-primary/90"
        >
          <Link to="/contact">
            Contact Rankthon Today
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </AnimatedSection>
    </div>
  </section>
);

export default UrgencyCTA;
