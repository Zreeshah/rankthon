import SEOHead from "@/components/SEOHead";
import Layout from "@/components/Layout";

const TermsOfService = () => (
  <Layout>
    <SEOHead
      title="Terms of Service — Rankthon"
      description="Read Rankthon's terms of service governing the use of our website and SEO services."
      canonical="https://rankthon.com/terms"
      noindex
    />

    <section className="py-20 md:py-28">
      <div className="container">
        <div className="mx-auto max-w-3xl prose prose-neutral dark:prose-invert">
          <h1 className="text-4xl font-bold tracking-tight text-foreground">Terms of Service</h1>
          <p className="text-muted-foreground">Last updated: February 2026</p>

          <h2>1. Acceptance of Terms</h2>
          <p>By accessing and using the Rankthon website and services, you agree to be bound by these Terms of Service. If you do not agree with any part of these terms, please do not use our website or services.</p>

          <h2>2. Services</h2>
          <p>Rankthon provides search engine optimisation (SEO) services including but not limited to local SEO, e-commerce SEO, technical SEO, content strategy, and link building. The specific scope of services will be outlined in individual agreements with clients.</p>

          <h2>3. Free SEO Audit</h2>
          <p>Our free SEO audit is provided as a complimentary assessment with no obligation. The audit provides general recommendations and does not guarantee specific results. Detailed implementation requires a paid engagement.</p>

          <h2>4. Results Disclaimer</h2>
          <p>While we strive to deliver measurable improvements in search engine rankings and organic traffic, SEO results depend on many factors beyond our control, including search engine algorithm changes, competitor activity, and market conditions. We do not guarantee specific rankings or traffic figures.</p>

          <h2>5. Client Responsibilities</h2>
          <p>Clients agree to:</p>
          <ul>
            <li>Provide accurate and complete information about their business and website</li>
            <li>Grant necessary access to their website and analytics platforms</li>
            <li>Review and approve content and changes in a timely manner</li>
            <li>Comply with all applicable laws and regulations</li>
          </ul>

          <h2>6. Intellectual Property</h2>
          <p>All content, designs, and materials on the Rankthon website are the property of Rankthon and are protected by intellectual property laws. Clients retain ownership of their own content and data.</p>

          <h2>7. Confidentiality</h2>
          <p>We treat all client information as confidential. Case studies and testimonials are only published with explicit client consent.</p>

          <h2>8. Payment Terms</h2>
          <p>Payment terms will be outlined in individual service agreements. Late payments may result in suspension of services.</p>

          <h2>9. Limitation of Liability</h2>
          <p>Rankthon shall not be liable for any indirect, incidental, special, or consequential damages arising from the use of our services or website. Our total liability shall not exceed the amount paid for the specific services in question.</p>

          <h2>10. Termination</h2>
          <p>Either party may terminate a service agreement with 30 days' written notice. Upon termination, the client will be responsible for payment of all services rendered up to the termination date.</p>

          <h2>11. Changes to Terms</h2>
          <p>We reserve the right to modify these terms at any time. Changes will be posted on this page with an updated revision date. Continued use of our services constitutes acceptance of the modified terms.</p>

          <h2>12. Governing Law</h2>
          <p>These terms shall be governed by and construed in accordance with applicable laws. Any disputes shall be resolved through good-faith negotiation before pursuing formal proceedings.</p>

          <h2>13. Contact Us</h2>
          <p>If you have any questions about these Terms of Service, please contact us at <a href="mailto:hello@rankthon.com" className="text-primary">hello@rankthon.com</a>.</p>
        </div>
      </div>
    </section>
  </Layout>
);

export default TermsOfService;
