import SEOHead from "@/components/SEOHead";
import Layout from "@/components/Layout";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const posts = [
  {
    slug: "local-seo-guide-2025",
    title: "The Complete Local SEO Guide for 2025",
    excerpt: "Everything you need to know about ranking in Google's Local Pack, Maps, and organic results for your city.",
    date: "2025-01-15",
    category: "Local SEO",
  },
  {
    slug: "ecommerce-seo-mistakes",
    title: "7 E-commerce SEO Mistakes Costing You Revenue",
    excerpt: "Common product page and site architecture mistakes that are silently killing your organic traffic and conversions.",
    date: "2025-01-08",
    category: "E-commerce SEO",
  },
  {
    slug: "core-web-vitals",
    title: "Core Web Vitals: What They Are and Why They Matter",
    excerpt: "A non-technical breakdown of Google's page experience signals and how to improve them for better rankings.",
    date: "2024-12-20",
    category: "Technical SEO",
  },
];

const Blog = () => (
  <Layout>
    <SEOHead
      title="SEO Blog — Tips, Guides & Strategies | Rankthon"
      description="Actionable SEO tips, guides, and strategies for local businesses and e-commerce brands. Stay ahead with the latest SEO insights from Rankthon."
      canonical="https://rankthon.com/blog"
    />

    <section className="bg-section-alt py-20 md:py-28">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">Blog</p>
          <h1 className="mb-4 text-4xl font-bold tracking-tight text-foreground md:text-5xl">
            SEO Insights & <span className="text-primary">Resources</span>
          </h1>
          <p className="text-lg text-muted-foreground">
            Practical guides and strategies to help you grow your organic presence.
          </p>
        </div>
      </div>
    </section>

    <section className="py-20 md:py-28">
      <div className="container">
        <div className="grid gap-8 md:grid-cols-3">
          {posts.map((post) => (
            <article key={post.slug} className="group rounded-lg border border-border bg-card p-8 transition-all hover:border-primary/30 hover:shadow-md">
              <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                {post.category}
              </span>
              <h2 className="mt-4 text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                {post.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{post.excerpt}</p>
              <p className="mt-4 text-xs text-muted-foreground">{new Date(post.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</p>
            </article>
          ))}
        </div>
        <div className="mt-12 text-center">
          <p className="text-muted-foreground">More articles coming soon. Stay tuned!</p>
        </div>
      </div>
    </section>
  </Layout>
);

export default Blog;
