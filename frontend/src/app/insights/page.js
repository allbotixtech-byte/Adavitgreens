"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Calendar, Search, Mail, User, X, Truck } from "lucide-react";
import PageBanner from "@/components/ui/PageBanner";
import PillLink, { pillClasses } from "@/components/ui/PillLink";

const categories = [
  "All",
  "E-Waste",
  "Plastic Waste",
  "EPR & Compliance",
  "Data Security",
  "Battery & Solar",
  "Circular Economy",
  "Sustainability for Business",
  "Company News",
];

const FALLBACK_IMG = "/images/blog_hero_bg.webp";

function formatDate(dateStr) {
  if (!dateStr) return "";
  return new Date(dateStr).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function InsightsPage() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    fetch("/api/blogs")
      .then((r) => r.json())
      .then((data) => {
        setBlogs(data.blogs || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const filtered = blogs.filter((b) => {
    const matchCat =
      activeCategory === "All" || b.category === activeCategory;
    const matchSearch =
      !searchQuery ||
      b.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (b.excerpt || "").toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <>
      <PageBanner
        eyebrow="Our Blog"
        title="Insights from the Recycling Floor"
        subtitle="Regulatory updates, practical guides and honest commentary on waste management in India."
        image="/images/blog_hero_bg.webp"
        breadcrumbs={[{ label: "Blog" }]}
      >
        <PillLink href="#articles" variant="green">
          Browse Articles <ArrowRight size={16} />
        </PillLink>
        <PillLink href="/schedule-pickup" variant="ghost">
          <Truck size={16} /> Schedule a Free Pickup
        </PillLink>
      </PageBanner>

      {/* ── FILTERS ── */}
      <section
        id="articles"
        className="sticky top-[70px] sm:top-[80px] lg:top-[128px] z-30 bg-white border-b border-secondary-200 shadow-sm scroll-mt-[140px]"
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-4">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            {/* Category pills */}
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => {
                const on = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    aria-pressed={on}
                    className={`px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-[11px] sm:text-xs font-semibold transition-all duration-200 cursor-pointer border ${
                      on
                        ? "bg-accent-600 border-accent-600 text-white"
                        : "bg-white border-secondary-200 text-primary-800 hover:border-accent-500 hover:text-accent-700"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {/* Search — inline styles: globals.css sets unlayered input rules
                that outrank Tailwind utilities. */}
            <div className="relative w-full lg:w-[280px] shrink-0">
              <Search
                size={16}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none z-10 text-accent-600"
              />
              <input
                type="text"
                placeholder="Search articles…"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search articles"
                style={{
                  width: "100%",
                  fontSize: "0.875rem",
                  padding: "0.6rem 2.4rem 0.6rem 2.5rem",
                  borderRadius: "9999px",
                  backgroundColor: "var(--color-secondary-50)",
                  border: "1px solid var(--color-secondary-200)",
                  color: "var(--color-secondary-900)",
                  outline: "none",
                }}
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-secondary-400 hover:text-primary-800"
                >
                  <X size={15} />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── BLOG GRID ── */}
      <section className="py-12 lg:py-16 bg-secondary-50">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          {!loading && filtered.length > 0 && (
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] mb-6 text-accent-700">
              <span className="h-[2px] w-6 rounded-full bg-accent-500" />
              {filtered.length} {filtered.length === 1 ? "article" : "articles"}
              {activeCategory !== "All" && ` in ${activeCategory}`}
            </p>
          )}

          {loading ? (
            /* Skeletons keep the grid from collapsing while data loads */
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="rounded-2xl overflow-hidden animate-pulse bg-white shadow-card">
                  <div className="aspect-[16/10] bg-secondary-100" />
                  <div className="p-6">
                    <div className="h-4 w-3/4 rounded mb-3 bg-secondary-100" />
                    <div className="h-3 w-full rounded mb-2 bg-secondary-100" />
                    <div className="h-3 w-5/6 rounded bg-secondary-100" />
                  </div>
                </div>
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="flex flex-col items-center text-center rounded-2xl border-2 border-dashed border-secondary-300 bg-white py-16 px-6">
              <span className="w-14 h-14 rounded-full bg-primary-50 text-primary-600 flex items-center justify-center">
                <Search size={24} strokeWidth={1.7} />
              </span>
              <p className="font-heading text-lg font-bold mt-4 mb-1.5 text-primary-800">No articles found</p>
              <p className="text-sm mb-6 text-secondary-500">
                {searchQuery ? `Nothing matches “${searchQuery}”.` : "Check back later for new content."}
              </p>
              {(searchQuery || activeCategory !== "All") && (
                <button
                  onClick={() => { setSearchQuery(""); setActiveCategory("All"); }}
                  className={pillClasses("navy", "cursor-pointer")}
                >
                  Clear filters
                </button>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((blog, i) => (
                <motion.article
                  key={blog.id}
                  initial={{ opacity: 0, y: 22 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: (i % 3) * 0.07, ease: [0.2, 0, 0, 1] }}
                  className="group rounded-2xl overflow-hidden bg-white border border-secondary-100 shadow-card hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                >
                  <Link href={`/insights/${blog.slug}`} className="flex flex-col h-full">
                    {/* Cover */}
                    <div className="relative aspect-[16/10] overflow-hidden bg-primary-50 shrink-0">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={blog.thumbnail || FALLBACK_IMG}
                        alt=""
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = FALLBACK_IMG;
                        }}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      {blog.category && (
                        <span className="absolute top-4 left-4 rounded-full bg-accent-600 text-white text-xs font-semibold px-3 py-1">
                          {blog.category}
                        </span>
                      )}
                    </div>

                    {/* Body */}
                    <div className="p-6 flex flex-col flex-1">
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-secondary-500 mb-2">
                        {blog.publishedAt && (
                          <span className="flex items-center gap-1.5">
                            <Calendar size={13} className="text-accent-600" />
                            {formatDate(blog.publishedAt)}
                          </span>
                        )}
                        {blog.author && (
                          <span className="flex items-center gap-1.5 min-w-0">
                            <User size={13} className="text-accent-600 shrink-0" />
                            <span className="truncate">{blog.author}</span>
                          </span>
                        )}
                      </div>
                      <h3 className="font-heading text-lg font-bold text-primary-800 leading-snug mb-2 line-clamp-2 group-hover:text-accent-700 transition-colors">
                        {blog.title}
                      </h3>
                      <p className="text-sm text-secondary-600 leading-relaxed line-clamp-3 flex-1">{blog.excerpt}</p>
                      <span className="inline-flex items-center gap-1.5 mt-4 text-sm font-semibold text-accent-700">
                        Read More <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                </motion.article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── NEWSLETTER CTA ── */}
      <section className="py-14 lg:py-16 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-primary-900 via-primary-800 to-primary-600 px-6 py-10 sm:px-12 sm:py-12 grid lg:grid-cols-[1fr_auto] items-center gap-8">
            <div className="absolute -right-16 -bottom-16 w-56 h-56 rounded-full border-[36px] border-accent-500/15" />
            <div className="relative flex items-start gap-5">
              <span className="hidden sm:flex w-14 h-14 rounded-full bg-accent-500 text-white items-center justify-center shrink-0">
                <Mail size={24} />
              </span>
              <div>
                <h2 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight mb-2 text-white">Stay Updated</h2>
                <p className="text-sm sm:text-base leading-relaxed text-white/75">
                  Monthly regulatory updates and recycling insights. No sales mail.
                </p>
              </div>
            </div>
            <div className="relative flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-[440px]">
              <input
                type="email"
                placeholder="Your email address"
                aria-label="Your email address"
                className="w-full sm:flex-1"
                style={{
                  fontSize: "0.875rem",
                  padding: "0.8rem 1.25rem",
                  borderRadius: "9999px",
                  backgroundColor: "rgba(255,255,255,0.1)",
                  color: "#ffffff",
                  border: "1px solid rgba(255,255,255,0.2)",
                  outline: "none",
                }}
              />
              <button className={pillClasses("green", "cursor-pointer shrink-0")}>Subscribe</button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
