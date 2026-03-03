import SEOHead from "@/components/SEOHead";
import Layout from "@/components/Layout";

const PrivacyPolicy = () => (
  <Layout>
    <SEOHead
      title="Privacy Policy — Rankthon"
      description="Read Rankthon's privacy policy to understand how we collect, use, and protect your personal information."
      canonical="https://rankthon.com/privacy"
      noindex
    />

    <section className="py-20 md:py-28">
      <div className="container">
        <div className="mx-auto max-w-3xl prose prose-neutral dark:prose-invert">
          <h1 className="text-4xl font-bold tracking-tight text-foreground">Privacy Policy</h1>
          <p className="text-muted-foreground">Last updated: February 2026</p>

          <h2>1. Information We Collect</h2>
          <p>When you visit our website or use our services, we may collect the following information:</p>
          <ul>
            <li><strong>Personal Information:</strong> Name, email address, phone number, and website URL when you fill out our contact or audit request forms.</li>
            <li><strong>Usage Data:</strong> Information about how you interact with our website, including pages visited, time spent, and referring URLs.</li>
            <li><strong>Cookies & Tracking:</strong> We use cookies and similar technologies to improve your browsing experience and analyse website traffic.</li>
          </ul>

          <h2>2. How We Use Your Information</h2>
          <p>We use the information we collect to:</p>
          <ul>
            <li>Provide and improve our SEO services</li>
            <li>Respond to your enquiries and deliver your free SEO audit</li>
            <li>Send relevant updates about our services (only with your consent)</li>
            <li>Analyse website performance and user behaviour to improve our site</li>
          </ul>

          <h2>3. Data Sharing</h2>
          <p>We do not sell, trade, or rent your personal information to third parties. We may share data with trusted service providers who assist us in operating our website and delivering our services, provided they agree to keep your information confidential.</p>

          <h2>4. Data Security</h2>
          <p>We implement appropriate technical and organisational measures to protect your personal data against unauthorised access, alteration, disclosure, or destruction.</p>

          <h2>5. Your Rights</h2>
          <p>You have the right to:</p>
          <ul>
            <li>Access the personal data we hold about you</li>
            <li>Request correction of inaccurate data</li>
            <li>Request deletion of your data</li>
            <li>Withdraw consent for marketing communications at any time</li>
          </ul>

          <h2>6. Cookies</h2>
          <p>Our website uses cookies to enhance your experience. You can control cookie settings through your browser preferences. Disabling cookies may affect certain features of our website.</p>

          <h2>7. Third-Party Links</h2>
          <p>Our website may contain links to third-party websites. We are not responsible for the privacy practices or content of those sites.</p>

          <h2>8. Changes to This Policy</h2>
          <p>We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated revision date.</p>

          <h2>9. Contact Us</h2>
          <p>If you have any questions about this Privacy Policy, please contact us at <a href="mailto:hello@rankthon.com" className="text-primary">hello@rankthon.com</a>.</p>
        </div>
      </div>
    </section>
  </Layout>
);

export default PrivacyPolicy;
