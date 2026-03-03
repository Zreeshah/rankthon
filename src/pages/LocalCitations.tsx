import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import SEOHead from "@/components/SEOHead";
import Layout from "@/components/Layout";
import AnimatedSection from "@/components/AnimatedSection";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import {
  CheckCircle,
  ArrowRight,
  Search,
  FileCheck,
  Upload,
  Target,
  BarChart3,
  Rocket,
  ShieldCheck,
  Globe,
  MapPin,
  Eye,
  TrendingUp,
  Users,
  Loader2,
} from "lucide-react";

const benefits = [
  { icon: MapPin, text: "Improves Google Map Pack rankings" },
  { icon: ShieldCheck, text: "Strengthens local search authority" },
  { icon: Eye, text: "Increases online visibility" },
  { icon: TrendingUp, text: "Builds trust with search engines" },
  { icon: FileCheck, text: "Prevents NAP inconsistencies" },
  { icon: Users, text: "Drives referral traffic" },
];

const process = [
  { step: "1", icon: Search, title: "NAP Audit", desc: "We analyze your current listings and identify inconsistencies." },
  { step: "2", icon: FileCheck, title: "Data Standardization", desc: "We standardize your business information for perfect consistency." },
  { step: "3", icon: Upload, title: "Manual Submission", desc: "We manually submit your business to high-authority directories." },
  { step: "4", icon: Target, title: "Industry & Local Targeting", desc: "We include niche-specific and city-based directories where relevant." },
  { step: "5", icon: BarChart3, title: "Reporting", desc: "You receive a detailed report with all live citation links." },
];

const whatYouGet = [
  "Accurate NAP listings",
  "Manual submissions (no automation spam)",
  "High-quality directories",
  "Duplicate listing prevention",
  "SEO-optimized descriptions",
  "Full submission report",
];

const packages = [
  {
    name: "Starter",
    color: "bg-emerald-500",
    colorLight: "text-emerald-600 dark:text-emerald-400",
    borderColor: "border-emerald-500/30",
    citations: "50",
    price: "$35",
    tagline: "Perfect for new businesses or startups building foundational authority.",
    features: [
      "50 high-quality citation submissions",
      "Manual submission process",
      "NAP consistency check",
      "Submission report",
    ],
  },
  {
    name: "Growth",
    color: "bg-primary",
    colorLight: "text-primary",
    borderColor: "border-primary/30",
    citations: "100",
    price: "$60",
    tagline: "Ideal for businesses looking to improve local rankings faster.",
    popular: true,
    features: [
      "100 high-authority citations",
      "Manual submissions",
      "Optimized business descriptions",
      "NAP standardization",
      "Detailed reporting",
    ],
  },
  {
    name: "Authority",
    color: "bg-red-500",
    colorLight: "text-red-600 dark:text-red-400",
    borderColor: "border-red-500/30",
    citations: "300",
    price: "$150",
    tagline: "For businesses serious about dominating local search results.",
    features: [
      "300 premium citation submissions",
      "Manual & niche directory placements",
      "Full NAP audit & cleanup guidance",
      "Optimized descriptions",
      "Comprehensive submission report",
    ],
  },
];

const whyChoose = [
  "Affordable pricing",
  "High-quality directories only",
  "100% manual submissions",
  "Fast turnaround",
  "Transparent reporting",
  "Built specifically for Local SEO success",
];

const LocalCitations = () => {
  const [selectedPackage, setSelectedPackage] = useState<typeof packages[0] | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [sending, setSending] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });

  const handleGetStarted = (pkg: typeof packages[0]) => {
    setSelectedPackage(pkg);
    setForm({ name: "", email: "", phone: "", message: "" });
    setDialogOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPackage) return;
    setSending(true);
    try {
      const { data, error } = await supabase.functions.invoke("send-citation-inquiry", {
        body: {
          name: form.name,
          email: form.email,
          phone: form.phone || undefined,
          message: form.message || undefined,
          packageName: selectedPackage.name,
          citations: selectedPackage.citations,
          price: selectedPackage.price,
        },
      });
      if (error) throw error;
      toast.success("Inquiry sent successfully! We'll get back to you shortly.");
      setDialogOpen(false);
    } catch (err) {
      console.error(err);
      toast.error("Failed to send inquiry. Please try again or email us directly.");
    } finally {
      setSending(false);
    }
  };

  return (
    <Layout>
      <SEOHead
        title="Local SEO Citations Services — Build Authority | Rankthon"
        description="Build powerful, consistent Local SEO Citations that strengthen your authority, improve local rankings, and increase visibility in the Google Map Pack."
        canonical="https://rankthon.com/services/local-citations"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Local SEO Citation Building",
          provider: { "@type": "Organization", name: "Rankthon", url: "https://rankthon.com" },
          description: "Build powerful, consistent Local SEO Citations that strengthen your authority and improve local rankings.",
          url: "https://rankthon.com/services/local-citations",
        }}
      />

      {/* Inquiry Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>
              Get Started — {selectedPackage?.name} Package
            </DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground">
            {selectedPackage?.citations} Citations · {selectedPackage?.price}
          </p>
          <form onSubmit={handleSubmit} className="mt-4 space-y-4">
            <Input
              required
              placeholder="Your Name *"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            <Input
              required
              type="email"
              placeholder="Your Email *"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
            <Input
              placeholder="Phone (optional)"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />
            <Textarea
              placeholder="Any additional details (optional)"
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
            />
            <Button type="submit" className="w-full" disabled={sending}>
              {sending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Sending…
                </>
              ) : (
                <>
                  Submit Inquiry <ArrowRight className="ml-2 h-4 w-4" />
                </>
              )}
            </Button>
          </form>
        </DialogContent>
      </Dialog>

      {/* Hero */}
      <section className="bg-section-alt py-20 md:py-28">
        <div className="container">
          <AnimatedSection className="mx-auto max-w-2xl text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
              Citation Building
            </p>
            <h1 className="mb-4 text-4xl font-bold tracking-tight text-foreground md:text-5xl">
              Local SEO <span className="text-primary">Citations</span> Services
            </h1>
            <p className="text-lg text-muted-foreground">
              If your business information isn't consistent across the web, Google doesn't trust it.
              And if Google doesn't trust it — you don't rank.
            </p>
            <p className="mt-4 text-muted-foreground">
              At Rankthon, we build powerful, consistent, and high-quality Local SEO Citations that strengthen your authority, improve local rankings, and increase visibility in the Google Map Pack.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* What Are Citations */}
      <section className="py-20 md:py-28">
        <div className="container">
          <div className="grid gap-12 md:grid-cols-2 md:items-center">
            <AnimatedSection>
              <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground">
                What Are Local SEO Citations?
              </h2>
              <p className="mb-6 leading-relaxed text-muted-foreground">
                Local citations are online mentions of your business name, address, and phone number (NAP) across directories, business listings, and local platforms.
              </p>
              <p className="leading-relaxed text-muted-foreground">
                When your business details are consistent across trusted platforms, search engines gain confidence in your legitimacy.
              </p>
              <p className="mt-4 text-lg font-semibold text-primary">
                More trust = Better rankings.
              </p>
            </AnimatedSection>
            <AnimatedSection delay={0.15}>
              <Card className="border-border">
                <CardHeader>
                  <CardTitle className="text-lg">Examples include:</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {["Google Business directories", "Local business directories", "Industry-specific listings", "High-authority citation platforms"].map((item) => (
                    <div key={item} className="flex items-center gap-3">
                      <Globe className="h-5 w-5 shrink-0 text-primary" />
                      <span className="text-muted-foreground">{item}</span>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Why Citations Matter */}
      <section className="bg-section-alt py-20 md:py-28">
        <div className="container">
          <AnimatedSection className="mx-auto mb-12 max-w-2xl text-center">
            <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground">
              Why Citations Matter for Local SEO
            </h2>
            <p className="text-muted-foreground">
              Citations are one of the core ranking factors in local search. Here's what proper citation building does for your business:
            </p>
          </AnimatedSection>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((b, i) => (
              <AnimatedSection key={b.text} delay={i * 0.08}>
                <Card className="h-full border-border transition-shadow hover:shadow-md">
                  <CardContent className="flex items-start gap-4 p-6">
                    <b.icon className="mt-0.5 h-6 w-6 shrink-0 text-primary" />
                    <span className="font-medium text-foreground">{b.text}</span>
                  </CardContent>
                </Card>
              </AnimatedSection>
            ))}
          </div>
          <AnimatedSection className="mt-10 text-center">
            <p className="text-muted-foreground">
              If your competitors have 200+ consistent citations and you have 15 — guess who Google favors?
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Our Process */}
      <section className="py-20 md:py-28">
        <div className="container">
          <AnimatedSection className="mx-auto mb-12 max-w-2xl text-center">
            <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground">
              Our Citation Building Process
            </h2>
            <p className="text-muted-foreground">
              We don't spam low-quality directories. We focus on relevance, authority, and consistency.
            </p>
          </AnimatedSection>
          <div className="grid gap-8 md:grid-cols-5">
            {process.map((p, i) => (
              <AnimatedSection key={p.title} delay={i * 0.1}>
                <div className="text-center">
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                    <p.icon className="h-6 w-6 text-primary" />
                  </div>
                  <span className="mb-1 block text-xs font-bold uppercase tracking-widest text-primary">
                    Step {p.step}
                  </span>
                  <h3 className="mb-2 text-lg font-bold text-foreground">{p.title}</h3>
                  <p className="text-sm text-muted-foreground">{p.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* What You Get */}
      <section className="bg-section-alt py-20 md:py-28">
        <div className="container">
          <div className="grid gap-12 md:grid-cols-2 md:items-center">
            <AnimatedSection>
              <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground">
                What You Get
              </h2>
              <ul className="space-y-3">
                {whatYouGet.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 font-semibold text-foreground">
                We build citations that actually support rankings — not just numbers.
              </p>
            </AnimatedSection>
            <AnimatedSection delay={0.15} className="flex items-center justify-center">
              <div className="rounded-2xl bg-primary/10 p-10 text-center">
                <ShieldCheck className="mx-auto mb-4 h-16 w-16 text-primary" />
                <p className="text-xl font-bold text-foreground">Quality Over Quantity</p>
                <p className="mt-2 text-sm text-muted-foreground">
                  Every citation is manually submitted to trusted, high-authority directories.
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Pricing Packages */}
      <section className="py-20 md:py-28">
        <div className="container">
          <AnimatedSection className="mx-auto mb-12 max-w-2xl text-center">
            <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground">
              Local SEO Citation Packages
            </h2>
            <p className="text-muted-foreground">
              Choose the package that fits your growth stage.
            </p>
          </AnimatedSection>

          <div className="grid gap-8 md:grid-cols-3">
            {packages.map((pkg, i) => (
              <AnimatedSection key={pkg.name} delay={i * 0.12}>
                <Card
                  className={`relative h-full border-2 transition-shadow hover:shadow-lg ${
                    pkg.popular ? "border-primary shadow-md" : "border-border"
                  }`}
                >
                  {pkg.popular && (
                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                      <span className="rounded-full bg-primary px-4 py-1 text-xs font-bold uppercase tracking-wider text-primary-foreground">
                        Most Popular
                      </span>
                    </div>
                  )}
                  <CardHeader className="pb-2 pt-8 text-center">
                    <span className={`text-sm font-bold uppercase tracking-widest ${pkg.colorLight}`}>
                      {pkg.name} Package
                    </span>
                    <div className="mt-4">
                      <span className="text-5xl font-extrabold text-foreground">{pkg.price}</span>
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {pkg.citations} Local Citations
                    </p>
                  </CardHeader>
                  <CardContent className="space-y-6 pt-4">
                    <p className="text-center text-sm text-muted-foreground">{pkg.tagline}</p>
                    <ul className="space-y-3">
                      {pkg.features.map((f) => (
                        <li key={f} className="flex items-start gap-3">
                          <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                          <span className="text-sm text-muted-foreground">{f}</span>
                        </li>
                      ))}
                    </ul>
                    <Button
                      className="w-full"
                      variant={pkg.popular ? "default" : "outline"}
                      onClick={() => handleGetStarted(pkg)}
                    >
                      Get Started <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </CardContent>
                </Card>
              </AnimatedSection>
            ))}
          </div>

          {/* Comparison Table */}
          <AnimatedSection className="mt-16">
            <Card className="overflow-hidden border-border">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-border bg-muted/50">
                      <th className="px-6 py-4 font-semibold text-foreground">Feature</th>
                      <th className="px-6 py-4 text-center font-semibold text-emerald-600 dark:text-emerald-400">Starter</th>
                      <th className="px-6 py-4 text-center font-semibold text-primary">Growth</th>
                      <th className="px-6 py-4 text-center font-semibold text-red-600 dark:text-red-400">Authority</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { feature: "Citations", starter: "50", growth: "100", authority: "300" },
                      { feature: "Price", starter: "$35", growth: "$60", authority: "$150" },
                      { feature: "Manual Submissions", starter: true, growth: true, authority: true },
                      { feature: "NAP Consistency Check", starter: true, growth: true, authority: true },
                      { feature: "Optimized Descriptions", starter: false, growth: true, authority: true },
                      { feature: "NAP Standardization", starter: false, growth: true, authority: true },
                      { feature: "Niche Directory Placements", starter: false, growth: false, authority: true },
                      { feature: "Full NAP Audit & Cleanup", starter: false, growth: false, authority: true },
                      { feature: "Submission Report", starter: true, growth: true, authority: true },
                    ].map((row, idx) => (
                      <tr key={row.feature} className={`border-b border-border ${idx % 2 === 0 ? "" : "bg-muted/30"}`}>
                        <td className="px-6 py-3.5 font-medium text-foreground">{row.feature}</td>
                        {(["starter", "growth", "authority"] as const).map((tier) => (
                          <td key={tier} className="px-6 py-3.5 text-center">
                            {typeof row[tier] === "boolean" ? (
                              row[tier] ? (
                                <CheckCircle className="mx-auto h-5 w-5 text-primary" />
                              ) : (
                                <span className="text-muted-foreground">—</span>
                              )
                            ) : (
                              <span className="font-semibold text-foreground">{row[tier]}</span>
                            )}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </AnimatedSection>

          {/* Which Package */}
          <AnimatedSection className="mt-12">
            <Card className="border-border bg-muted/30 p-8 md:p-10">
              <h3 className="mb-4 text-xl font-bold text-foreground">Which Package Should You Choose?</h3>
              <div className="space-y-2 text-muted-foreground">
                <p><strong className="text-foreground">New business?</strong> → Start with 50 citations.</p>
                <p><strong className="text-foreground">Moderate competition?</strong> → 100 citations is ideal.</p>
                <p><strong className="text-foreground">Highly competitive niche or city?</strong> → 300 citations gives you serious authority.</p>
              </div>
              <p className="mt-4 text-sm text-muted-foreground">
                If you're unsure, we can analyze your market and recommend the best option.
              </p>
            </Card>
          </AnimatedSection>
        </div>
      </section>

      {/* Why Choose Rankthon */}
      <section className="bg-section-alt py-20 md:py-28">
        <div className="container">
          <AnimatedSection className="mx-auto mb-12 max-w-2xl text-center">
            <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground">
              Why Choose Rankthon for Citation Building?
            </h2>
          </AnimatedSection>
          <div className="mx-auto grid max-w-3xl gap-4 sm:grid-cols-2">
            {whyChoose.map((item, i) => (
              <AnimatedSection key={item} delay={i * 0.06}>
                <div className="flex items-center gap-3 rounded-lg border border-border bg-card p-4">
                  <CheckCircle className="h-5 w-5 shrink-0 text-primary" />
                  <span className="font-medium text-foreground">{item}</span>
                </div>
              </AnimatedSection>
            ))}
          </div>
          <AnimatedSection className="mt-8 text-center">
            <p className="text-muted-foreground">We focus on real impact — not inflated numbers.</p>
          </AnimatedSection>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-28">
        <div className="container">
          <AnimatedSection className="mx-auto max-w-2xl text-center">
            <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground">
              Ready to Strengthen Your Local Authority?
            </h2>
            <p className="mb-2 text-muted-foreground">Your competitors are building citations right now.</p>
            <p className="mb-8 text-muted-foreground">
              Let Rankthon help you build a strong, trusted local presence that improves rankings and drives consistent growth.
            </p>
            <Button size="lg" asChild>
              <Link to="/contact">
                <Rocket className="mr-2 h-5 w-5" />
                Start Building Your Citations Today
              </Link>
            </Button>
          </AnimatedSection>
        </div>
      </section>

      {/* One Last Thing */}
      <section className="bg-foreground py-20 text-background dark:bg-card dark:text-foreground">
        <div className="container">
          <AnimatedSection className="mx-auto max-w-2xl text-center">
            <h2 className="mb-6 text-3xl font-bold tracking-tight">One Last Thing</h2>
            <p className="mb-4 opacity-80">
              Local SEO isn't just about optimizing your website.
              It's about building trust everywhere your business appears online.
            </p>
            <p className="mb-6 font-semibold">And citations are the foundation of that trust.</p>
            <p className="opacity-80">
              If you want stronger rankings, more visibility, and more local customers — it starts here.
            </p>
          </AnimatedSection>
        </div>
      </section>
    </Layout>
  );
};

export default LocalCitations;
