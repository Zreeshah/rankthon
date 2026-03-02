import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import SEOHead from "@/components/SEOHead";
import Layout from "@/components/Layout";
import { Mail, Phone, MapPin, ArrowRight, CheckCircle, Loader2 } from "lucide-react";
import Testimonials from "@/components/Testimonials";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

const Contact = () => {
  const { toast } = useToast();
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const { data, error } = await supabase.functions.invoke("send-contact-inquiry", {
        body: {
          name: formData.get("name"),
          email: formData.get("email"),
          website: formData.get("website"),
          business: formData.get("business"),
          message: formData.get("message"),
        },
      });

      if (error) throw error;

      setSubmitted(true);
      toast({
        title: "Request received!",
        description: "We'll get back to you within 24 hours with your free SEO audit.",
      });
    } catch (err) {
      console.error(err);
      toast({
        title: "Something went wrong",
        description: "Please try again or email us directly at hello@rankthon.com.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact Rankthon",
    description: "Get a free SEO audit for your business.",
    url: "https://rankthon.com/contact",
  };

  return (
    <Layout>
      <SEOHead
        title="Free SEO Audit — Contact Rankthon"
        description="Get a free, no-obligation SEO audit for your local or e-commerce business. Discover what's holding your website back and how to fix it."
        canonical="https://rankthon.com/contact"
        jsonLd={jsonLd}
      />

      <section className="bg-section-alt py-20 md:py-28">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
              Get Started
            </p>
            <h1 className="mb-4 text-4xl font-bold tracking-tight text-foreground md:text-5xl">
              Claim Your <span className="text-primary">Free SEO Audit</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              Tell us about your business and we'll send you a custom SEO audit within 24 hours.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container">
          <div className="grid gap-12 md:grid-cols-5">
            {/* Form */}
            <div className="md:col-span-3">
              {submitted ? (
                <div className="rounded-lg border border-primary/20 bg-primary/5 p-12 text-center">
                  <CheckCircle className="mx-auto mb-4 h-12 w-12 text-primary" />
                  <h2 className="mb-2 text-2xl font-bold text-foreground">
                    Thank You!
                  </h2>
                  <p className="text-muted-foreground">
                    We've received your request. Expect your free SEO audit in your inbox within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="mb-2 block text-sm font-medium text-foreground">
                        Full Name *
                      </label>
                      <Input id="name" name="name" placeholder="Abuzar" required />
                    </div>
                    <div>
                      <label htmlFor="email" className="mb-2 block text-sm font-medium text-foreground">
                        Email *
                      </label>
                      <Input id="email" name="email" type="email" placeholder="you@company.com" required />
                    </div>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="website" className="mb-2 block text-sm font-medium text-foreground">
                        Website URL *
                      </label>
                      <Input id="website" name="website" placeholder="https://yoursite.com" required />
                    </div>
                    <div>
                      <label htmlFor="business" className="mb-2 block text-sm font-medium text-foreground">
                        Business Type
                      </label>
                      <Input id="business" name="business" placeholder="E-commerce, Local, SaaS..." />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="message" className="mb-2 block text-sm font-medium text-foreground">
                      Tell us about your goals
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      placeholder="What are your biggest SEO challenges? What results are you looking for?"
                      rows={5}
                    />
                  </div>
                  <Button type="submit" size="lg" className="w-full sm:w-auto" disabled={loading}>
                    {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                    Request Free Audit <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                  <p className="text-xs text-muted-foreground">
                    No spam, no obligation. Just actionable SEO insights.
                  </p>
                </form>
              )}
            </div>

            {/* Contact Info */}
            <div className="space-y-8 md:col-span-2">
              <div>
                <h3 className="mb-4 text-lg font-semibold text-foreground">
                  What You'll Get
                </h3>
                <ul className="space-y-3">
                  {[
                    "Complete technical SEO audit",
                    "Keyword opportunity analysis",
                    "Competitor comparison",
                    "Actionable recommendations",
                    "Priority roadmap",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span className="text-sm text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-lg border border-border bg-card p-6">
                <h3 className="mb-4 text-lg font-semibold text-foreground">
                  Get in Touch
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Mail className="h-5 w-5 text-primary" />
                    <span className="text-sm text-muted-foreground">hello@rankthon.com</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <Testimonials />
    </Layout>
  );
};

export default Contact;
