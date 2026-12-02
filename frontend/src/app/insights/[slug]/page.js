"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Calendar, Tag, ChevronDown, Truck, ListChecks } from "lucide-react";
import PageBanner from "@/components/ui/PageBanner";
import SectionHeading from "@/components/ui/SectionHeading";
import PillLink from "@/components/ui/PillLink";

const FALLBACK_IMG = "/images/blog_hero_bg.webp";

function estimateReadTime(content) {
  if (!content) return 3;
  const text = content.replace(/<[^>]*>/g, "");
  return Math.max(2, Math.ceil(text.split(/\s+/).length / 220));
}

function formatDate(dateStr) {
  if (!dateStr) return "";
  return new Date(dateStr).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function extractHeadings(html) {
  if (!html) return [];
  const regex = /<h2[^>]*>(.*?)<\/h2>/gi;
  const headings = [];
  let match;
  while ((match = regex.exec(html)) !== null) {
    const text = match[1].replace(/<[^>]*>/g, "");
    const id = text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    headings.push({ text, id });
  }
  return headings;
}

function addIdsToHeadings(html) {
  if (!html) return "";
  return html.replace(/<h2([^>]*)>(.*?)<\/h2>/gi, (match, attrs, text) => {
    const plainText = text.replace(/<[^>]*>/g, "");
    const id = plainText
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    return `<h2${attrs} id="${id}">${text}</h2>`;
  });
}

function FaqAccordion({ items }) {
  const [openIndex, setOpenIndex] = useState(null);
  return (
    <div className="space-y-2">
      {items.map((item, i) => (
        <div
          key={i}
          className={`rounded-xl overflow-hidden bg-white border transition-colors duration-200 ${
            openIndex === i ? "border-accent-400 shadow-card" : "border-secondary-200"
          }`}
        >
          <button
            onClick={() => setOpenIndex(openIndex === i ? null : i)}
            className={`w-full flex items-center justify-between px-5 py-4 text-left cursor-pointer ${
              openIndex === i ? "bg-accent-50" : "bg-white"
            }`}
          >
            <span className="text-sm sm:text-[15px] font-semibold pr-4 text-primary-800">
              {item.question}
            </span>
            <span
              className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                openIndex === i ? "bg-accent-600 text-white" : "bg-primary-50 text-primary-700"
              }`}
            >
              <ChevronDown
                size={17}
                className="transition-transform duration-200"
                style={{ transform: openIndex === i ? "rotate(180deg)" : "rotate(0deg)" }}
              />
            </span>
          </button>
          <div
            className="overflow-hidden transition-all duration-300"
            style={{
              maxHeight: openIndex === i ? "500px" : "0",
              opacity: openIndex === i ? 1 : 0,
            }}
          >
            <div className="px-5 pb-5 pt-1 text-sm leading-relaxed text-secondary-600">
              {item.answer}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function BlogPostPage() {
  const { slug } = useParams();
  const [blog, setBlog] = useState(null);
  const [relatedBlogs, setRelatedBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (!slug) return;
    fetch(`/api/blogs/${slug}`)
      .then((r) => {
        if (!r.ok) throw new Error("Not found");
        return r.json();
      })
      .then((data) => {
        setBlog(data);
        setLoading(false);
        return fetch("/api/blogs");
      })
      .then((r) => r.json())
      .then((data) => {
        const others = (data.blogs || []).filter((b) => b.slug !== slug);
        setRelatedBlogs(others.slice(0, 3));
      })
      .catch(() => {
        setNotFound(true);
        setLoading(false);
      });
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center bg-secondary-50">
        <div className="w-9 h-9 border-[3px] rounded-full animate-spin border-primary-100 border-t-accent-600" />
      </div>
    );
  }

  if (notFound || !blog) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center text-center px-4 bg-secondary-50">
        <h1 className="font-heading text-2xl font-bold mb-3 text-primary-800">Article Not Found</h1>
        <p className="text-sm mb-6 text-secondary-500">
          The article you&apos;re looking for doesn&apos;t exist or has been removed.
        </p>
        <PillLink href="/insights" variant="green">
          <ArrowLeft size={15} /> Back to All Articles
        </PillLink>
      </div>
    );
  }

  const headings = extractHeadings(blog.content);
  const processedContent = addIdsToHeadings(blog.content);
  const readTime = estimateReadTime(blog.content);

  const faqItems = blog.faqs || [];

  const shortTitle = blog.title.length > 48 ? `${blog.title.slice(0, 46).trimEnd()}…` : blog.title;
  const metaLine = [blog.author && `By ${blog.author}`, formatDate(blog.publishedAt), `${readTime} min read`]
    .filter(Boolean)
    .join("  ·  ");

  return (
    <>
      <PageBanner
        eyebrow={blog.category || "Blog"}
        title={blog.title}
        subtitle={metaLine}
        image="/images/blog_hero_bg.webp"
        breadcrumbs={[{ label: "Blog", href: "/insights" }, { label: shortTitle }]}
      >
        <PillLink href="/insights" variant="green">
          <ArrowLeft size={16} /> All Articles
        </PillLink>
        <PillLink href="/schedule-pickup" variant="ghost">
          <Truck size={16} /> Schedule a Free Pickup
        </PillLink>
      </PageBanner>

      {/* ── TOC + CONTENT ── */}
      <section className="py-12 lg:py-16 bg-secondary-50">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-10">
            {/* TOC Sidebar - LEFT on desktop, TOP on mobile */}
            {headings.length > 0 && (
              <aside className="w-full lg:w-[30%] shrink-0">
                <div className="rounded-2xl bg-white shadow-card border-t-4 border-accent-500 p-5 sm:p-6 lg:sticky lg:top-[150px]">
                  <h4 className="flex items-center gap-3 font-heading text-lg font-bold mb-4 text-primary-800">
                    <span className="w-9 h-9 rounded-full bg-primary-700 text-white flex items-center justify-center">
                      <ListChecks size={17} />
                    </span>
                    Table of Contents
                  </h4>
                  <nav className="max-h-[220px] sm:max-h-none lg:max-h-[50vh] overflow-y-auto space-y-1 pr-1">
                    {headings.map((h) => (
                      <a
                        key={h.id}
                        href={`#${h.id}`}
                        className="flex items-start gap-2 rounded-lg px-2.5 py-2 text-[13px] sm:text-sm font-medium leading-relaxed text-secondary-700 border-l-[3px] border-transparent hover:border-accent-500 hover:bg-accent-50 hover:text-primary-800 transition-colors"
                      >
                        <ArrowRight size={14} className="shrink-0 mt-1 text-accent-600" />
                        <span className="line-clamp-2">{h.text}</span>
                      </a>
                    ))}
                  </nav>
                </div>
              </aside>
            )}

            {/* Main Content - RIGHT on desktop */}
            <motion.article
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="min-w-0 flex-1 rounded-2xl bg-white shadow-card p-5 sm:p-8 lg:p-10"
            >
              {/* Featured Image (hidden if the upload is missing) */}
              {blog.thumbnail && (
                <div className="w-full rounded-xl overflow-hidden mb-8 bg-primary-50">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={blog.thumbnail}
                    alt={blog.title}
                    onError={(e) => {
                      e.currentTarget.parentElement.style.display = "none";
                    }}
                    className="w-full h-auto max-h-[480px] object-cover"
                  />
                </div>
              )}

              <div
                className="blog-content prose-custom"
                dangerouslySetInnerHTML={{ __html: processedContent }}
              />

              {/* FAQ Section */}
              {faqItems.length > 0 && (
                <div className="mt-10 sm:mt-14">
                  <h2 className="font-heading text-xl sm:text-2xl font-bold mb-5 text-primary-800 flex items-center gap-3">
                    <span className="h-[3px] w-8 rounded-full bg-accent-500" />
                    FAQs
                  </h2>
                  <FaqAccordion items={faqItems} />
                </div>
              )}

              {/* Tags */}
              {blog.tags && blog.tags.length > 0 && (
                <div className="mt-10 pt-8 flex flex-wrap items-center gap-2 border-t border-secondary-100">
                  <Tag size={15} className="text-accent-600" />
                  {blog.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full text-xs font-semibold bg-accent-50 border border-accent-200 text-primary-800"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              {/* Back link */}
              <div className="mt-10 text-center">
                <PillLink href="/insights" variant="outline">
                  <ArrowLeft size={15} /> Back to All Blogs
                </PillLink>
              </div>
            </motion.article>
          </div>
        </div>
      </section>

      {/* ── RELATED ARTICLES ── */}
      {relatedBlogs.length > 0 && (
        <section className="py-14 lg:py-20 bg-white">
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
            <SectionHeading eyebrow="Keep Reading" title="Related Articles" className="mb-10" />
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedBlogs.map((post) => (
                <article
                  key={post.id}
                  className="group rounded-2xl overflow-hidden bg-white border border-secondary-100 shadow-card hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                >
                  <Link href={`/insights/${post.slug}`} className="flex flex-col h-full">
                    <div className="relative aspect-[16/10] overflow-hidden bg-primary-50">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={post.thumbnail || FALLBACK_IMG}
                        alt=""
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = FALLBACK_IMG;
                        }}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      {post.category && (
                        <span className="absolute top-4 left-4 rounded-full bg-accent-600 text-white text-xs font-semibold px-3 py-1">
                          {post.category}
                        </span>
                      )}
                    </div>
                    <div className="p-6 flex flex-col flex-1">
                      {post.publishedAt && (
                        <p className="flex items-center gap-1.5 text-xs text-secondary-500 mb-2">
                          <Calendar size={13} className="text-accent-600" />
                          {formatDate(post.publishedAt)}
                        </p>
                      )}
                      <h3 className="font-heading text-lg font-bold text-primary-800 leading-snug mb-2 line-clamp-2 group-hover:text-accent-700 transition-colors">
                        {post.title}
                      </h3>
                      <p className="text-sm text-secondary-600 leading-relaxed line-clamp-3 flex-1">{post.excerpt}</p>
                      <span className="inline-flex items-center gap-1.5 mt-4 text-sm font-semibold text-accent-700">
                        Read More <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── CTA BANNER ── */}
      <section className={relatedBlogs.length > 0 ? "pb-14 lg:pb-20 bg-white" : "py-14 lg:py-20 bg-white"}>
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-primary-900 via-primary-800 to-primary-600 px-6 py-10 sm:px-12 sm:py-12 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="absolute -right-16 -bottom-16 w-56 h-56 rounded-full border-[36px] border-accent-500/15" />
            <div className="relative max-w-[640px]">
              <h3 className="font-heading text-2xl sm:text-3xl font-bold text-white tracking-tight mb-3">
                Have Equipment to Decommission?
              </h3>
              <p className="text-white/75 text-sm sm:text-base leading-relaxed">
                Tell us what you have and where it is. We&apos;ll come back within one working day with a collection plan.
              </p>
              <p className="text-xs mt-3 text-accent-300 font-semibold uppercase tracking-wider">
                CPCB Authorized | ISO 14001 Certified | Pan-India Collection
              </p>
            </div>
            <div className="relative flex flex-col sm:flex-row gap-3 shrink-0">
              <PillLink href="/schedule-pickup" variant="green">
                Schedule a Free Pickup <ArrowRight size={15} />
              </PillLink>
              <PillLink href="/contact" variant="ghost">
                Contact Sales
              </PillLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
