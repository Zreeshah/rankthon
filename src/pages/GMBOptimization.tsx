import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import SEOHead from "@/components/SEOHead";
import Layout from "@/components/Layout";
import AnimatedSection from "@/components/AnimatedSection";
import {
  CheckCircle,
  ArrowRight,
  MapPin,
  Phone,
  Navigation,
  MousePointerClick,
  ShieldCheck,
  Star,
  Settings,
  Tag,
  FileText,
  Image,
  MessageSquare,
  HelpCircle,
  Search,
  Target,
  TrendingUp,
  BarChart3,
  Briefcase,
  Stethoscope,
  Wrench,
  HardHat,
  Home,
  Building2,
  Users,
  Rocket,
  Eye,
  Award,
  DollarSign,
  Zap,
} from "lucide-react";

const profileImpacts = [
  { icon: MapPin, text: "Map Pack rankings" },
  { icon: Phone, text: "Phone calls" },
  { icon: Navigation, text: "Direction requests" },
  { icon: MousePointerClick, text: "Website clicks" },
  { icon: ShieldCheck, text: "Customer trust" },
  { icon: Star, text: "Review conversions" },
];

const optimizations = [
  {
    icon: Settings,
    title: "Profile Setup & Verification",
    items: [
      "Complete setup from scratch (if needed)",
      "Proper business category selection",
      "Service area configuration",
      "Verification guidance",
    ],
  },
  {
    icon: Tag,
    title: "Category & Service Optimization",
    items: [
      "Primary & secondary category strategy",
      "Service-level keyword optimization",
      "Geo-targeted service descriptions",
    ],
  },
  {
    icon: FileText,
    title: "Business Description Optimization",
    items: [
      "SEO-focused, conversion-driven descriptions",
      "Improved relevance and engagement",
    ],
  },
  {
    icon: Briefcase,
    title: "Products & Services Section",
    items: [
      "Fully optimized listings",
      "Increased keyword coverage",
      "Greater profile depth",
    ],
  },
  {
    icon: Image,
    title: "Image & Media Optimization",
    items: [
      "Geo-tagging strategy guidance",
      "Image naming & optimization best practices",
      "Visual branding alignment",
    ],
  },
  {
    icon: MessageSquare,
    title: "Google Posts Strategy",
    items: [
      "Ongoing posting strategy",
      "Increased engagement signals",
      "Profile freshness signals",
    ],
  },
  {
    icon: HelpCircle,
    title: "Q&A Optimization",
    items: [
      "Seeded and optimized FAQs",
      "Narrative control",
      "Improved keyword relevance",
    ],
  },
  {
    icon: Star,
    title: "Review Strategy",
    items: [
      "Review generation strategy",
      "Review response optimization",
      "Reputation positioning",
    ],
  },
];

const rankingFactors = [
  { label: "Relevance", desc: "Increase keyword relevance" },
  { label: "Distance", desc: "Improve authority signals" },
  { label: "Prominence", desc: "Boost engagement metrics" },
];

const idealFor = [
  { icon: Briefcase, text: "Law firms" },
  { icon: Stethoscope, text: "Medical clinics" },
  { icon: Wrench, text: "Home service providers" },
  { icon: HardHat, text: "Contractors" },
  { icon: Home, text: "Real estate agents" },
  { icon: Building2, text: "Local agencies" },
  { icon: Users, text: "Multi-location businesses" },
];

const processSteps = [
  {
    step: "1",
    icon: Search,
    title: "Profile Audit",
    desc: "We analyze your current ranking position, competitors, and profile strength.",
  },
  {
    step: "2",
    icon: Settings,
    title: "Optimization Implementation",
    desc: "We optimize every section of your profile for maximum local SEO impact.",
  },
  {
    step: "3",
    icon: Target,
    title: "Competitive Positioning",
    desc: "We identify gaps between you and top competitors and close them.",
  },
  {
    step: "4",
    icon: TrendingUp,
    title: "Ongoing Strategy (Optional)",
    desc: "We provide ongoing optimization, posting, and growth support.",
  },
];

const expectedResults = [
  "Higher Map Pack rankings",
  "Increased calls & inquiries",
  "Stronger brand trust",
  "Better local visibility",
  "More qualified leads",
];

const whyChoose = [
  "Local SEO specialists",
  "Proven ranking strategies",
  "Conversion-focused optimization",
  "Transparent communication",
  "Affordable pricing",
];

const GMBOptimization = () => (
  <Layout>
    <SEOHead
      title="Google Business Profile (GMB) Optimization Services | Rankthon"
      description="Professional GMB optimization services that boost Map Pack rankings, increase calls, and turn your Google Business Profile into a lead-generating machine."
      canonical="https://rankthon.com/services/gmb-optimization"
      jsonLd={{
        "@context": "https://schema.org",
        "@type": "Service",
        name: "Google Business Profile Optimization",
        provider: { "@type": "Organization", name: "Rankthon", url: "https://rankthon.com" },
        description: "Professional GMB optimization services that boost Map Pack rankings and increase calls.",
        url: "https://rankthon.com/services/gmb-optimization",
      }}
    />

    {/* Hero */}
    <section className="bg-section-alt py-20 md:py-28">
      <div className="container">
        <AnimatedSection className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
            GMB Optimization
          </p>
          <h1 className="mb-4 text-4xl font-bold tracking-tight text-foreground md:text-5xl">
            Google Business Profile{" "}
            <span className="text-primary">Optimization</span> Services
          </h1>
          <p className="text-lg text-muted-foreground">
            Your Google Business Profile is the most powerful local ranking asset
            you own. When someone searches for your service in your city, the
            first thing they see isn't your website — it's the Map Pack.
          </p>
          <p className="mt-4 text-muted-foreground">
            If your profile isn't optimized, you're losing calls every single
            day. At Rankthon, we specialize in Google Business Profile
            Optimization that increases visibility, boosts rankings, and turns
            profile views into real leads.
          </p>
        </AnimatedSection>
      </div>
    </section>

    {/* Why GMB Optimization Matters */}
    <section className="py-20 md:py-28">
      <div className="container">
        <div className="grid gap-12 md:grid-cols-2 md:items-center">
          <AnimatedSection>
            <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground">
              Why Google Business Profile Optimization Matters
            </h2>
            <p className="mb-4 leading-relaxed text-muted-foreground">
              Your Google Business Profile (formerly Google My Business) directly
              impacts how customers find and choose your business online.
            </p>
            <p className="leading-relaxed text-muted-foreground">
              An unoptimized profile leaves money on the table.
            </p>
            <p className="mt-2 text-lg font-semibold text-primary">
              An optimized profile becomes a lead-generating machine.
            </p>
          </AnimatedSection>
          <AnimatedSection delay={0.15}>
            <Card className="border-border">
              <CardHeader>
                <CardTitle className="text-lg">
                  Your profile directly impacts:
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {profileImpacts.map((item) => (
                  <div key={item.text} className="flex items-center gap-3">
                    <item.icon className="h-5 w-5 shrink-0 text-primary" />
                    <span className="text-muted-foreground">{item.text}</span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </AnimatedSection>
        </div>
      </div>
    </section>

    {/* What We Optimize */}
    <section className="bg-section-alt py-20 md:py-28">
      <div className="container">
        <AnimatedSection className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground">
            What We Optimize
          </h2>
          <p className="text-muted-foreground">
            We don't just "fill in details." We strategically optimize every
            ranking factor.
          </p>
        </AnimatedSection>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {optimizations.map((opt, i) => (
            <AnimatedSection key={opt.title} delay={i * 0.08}>
              <Card className="h-full border-border transition-shadow hover:shadow-md">
                <CardContent className="p-6">
                  <opt.icon className="mb-3 h-7 w-7 text-primary" />
                  <h3 className="mb-3 text-lg font-bold text-foreground">
                    {opt.title}
                  </h3>
                  <ul className="space-y-2">
                    {opt.items.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        <span className="text-sm text-muted-foreground">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>

    {/* How GMB Optimization Improves Rankings */}
    <section className="py-20 md:py-28">
      <div className="container">
        <AnimatedSection className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground">
            How GMB Optimization Improves Rankings
          </h2>
          <p className="text-muted-foreground">
            Google evaluates three core factors. We strengthen all three.
          </p>
        </AnimatedSection>
        <div className="grid gap-8 md:grid-cols-3">
          {rankingFactors.map((f, i) => (
            <AnimatedSection key={f.label} delay={i * 0.1}>
              <Card className="h-full border-border text-center transition-shadow hover:shadow-md">
                <CardContent className="p-8">
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                    <BarChart3 className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="mb-2 text-xl font-bold text-foreground">
                    {f.label}
                  </h3>
                  <p className="text-muted-foreground">{f.desc}</p>
                </CardContent>
              </Card>
            </AnimatedSection>
          ))}
        </div>
        <AnimatedSection className="mt-10 text-center">
          <p className="font-semibold text-foreground">
            More optimization = More visibility.{" "}
            <span className="text-primary">More visibility = More leads.</span>
          </p>
        </AnimatedSection>
      </div>
    </section>

    {/* Who Needs This */}
    <section className="bg-section-alt py-20 md:py-28">
      <div className="container">
        <AnimatedSection className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground">
            Who Needs Google Business Profile Optimization?
          </h2>
          <p className="text-muted-foreground">
            If customers search for you locally — you need this.
          </p>
        </AnimatedSection>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {idealFor.map((item, i) => (
            <AnimatedSection key={item.text} delay={i * 0.06}>
              <Card className="border-border transition-shadow hover:shadow-md">
                <CardContent className="flex items-center gap-4 p-5">
                  <item.icon className="h-6 w-6 shrink-0 text-primary" />
                  <span className="font-medium text-foreground">
                    {item.text}
                  </span>
                </CardContent>
              </Card>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>

    {/* Our Process */}
    <section className="py-20 md:py-28">
      <div className="container">
        <AnimatedSection className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground">
            Our Process
          </h2>
        </AnimatedSection>
        <div className="grid gap-8 md:grid-cols-4">
          {processSteps.map((p, i) => (
            <AnimatedSection key={p.title} delay={i * 0.1}>
              <div className="text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                  <p.icon className="h-6 w-6 text-primary" />
                </div>
                <span className="mb-1 block text-xs font-bold uppercase tracking-widest text-primary">
                  Step {p.step}
                </span>
                <h3 className="mb-2 text-lg font-bold text-foreground">
                  {p.title}
                </h3>
                <p className="text-sm text-muted-foreground">{p.desc}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>

    {/* Expected Results */}
    <section className="bg-section-alt py-20 md:py-28">
      <div className="container">
        <div className="grid gap-12 md:grid-cols-2 md:items-center">
          <AnimatedSection>
            <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground">
              What Results Can You Expect?
            </h2>
            <ul className="space-y-3">
              {expectedResults.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <span className="text-muted-foreground">{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 font-semibold text-foreground">
              We focus on measurable growth — not vanity metrics.
            </p>
          </AnimatedSection>
          <AnimatedSection delay={0.15} className="flex items-center justify-center">
            <div className="rounded-2xl bg-primary/10 p-10 text-center">
              <Rocket className="mx-auto mb-4 h-16 w-16 text-primary" />
              <p className="text-xl font-bold text-foreground">
                Revenue-Focused Optimization
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                We treat your Google Business Profile like a revenue asset —
                because it is.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>

    {/* Why Choose Rankthon */}
    <section className="py-20 md:py-28">
      <div className="container">
        <AnimatedSection className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground">
            Why Choose Rankthon for GMB Optimization?
          </h2>
        </AnimatedSection>
        <div className="mx-auto max-w-lg">
          <ul className="space-y-3">
            {whyChoose.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <span className="font-medium text-foreground">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="bg-foreground py-20 text-background">
      <div className="container text-center">
        <h2 className="mb-4 text-3xl font-bold tracking-tight">
          Ready to Dominate the Map Pack?
        </h2>
        <p className="mb-4 text-lg opacity-70">
          If your competitors are ranking above you, their profiles are likely
          stronger. Let's fix that.
        </p>
        <p className="mb-8 opacity-70">
          Rankthon helps local businesses transform their Google Business Profile
          into a consistent lead-generation system.
        </p>
        <Button
          size="lg"
          asChild
          className="bg-primary text-primary-foreground hover:bg-primary/90"
        >
          <Link to="/contact">
            Get Started <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </div>
    </section>

    {/* One Last Thing */}
    <section className="py-20 md:py-28">
      <div className="container">
        <AnimatedSection className="mx-auto max-w-2xl text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground">
            One Last Thing
          </h2>
          <p className="mb-4 text-muted-foreground">
            Most businesses claim their profile is "optimized." Very few truly
            are.
          </p>
          <p className="mb-4 text-muted-foreground">
            The difference between position #7 and position #3 in the Map Pack
            can mean dozens of extra calls per month.
          </p>
          <p className="text-lg font-semibold text-foreground">
            Are you ready to turn your Google listing into your strongest sales
            channel?
          </p>
          <Button asChild className="mt-8" size="lg">
            <Link to="/contact">
              Let's Talk <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </AnimatedSection>
      </div>
    </section>
  </Layout>
);

export default GMBOptimization;
