"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { Save } from "lucide-react";
import { getAdminBlogBySlug, updateBlog } from "@/lib/adminApi";
import {
  PageHeader, Card, FormSection, FormError, CheckboxRow, SkeletonBlock, labelClass, fileInputClass, pillPrimary, pillSecondary,
} from "@/components/admin/AdminUI";

const categories = ["E-Waste", "Circular Economy", "EPR", "Data Security", "Sustainability", "Recycling Technology", "Responsible Business"];

export default function EditBlogPage() {
  const { slug } = useParams();
  const router = useRouter();
  const [form, setForm] = useState({ title: "", category: "", excerpt: "", content: "", author: "", tags: "", isPublished: false });
  const [thumbnail, setThumbnail] = useState(null);
  const [currentThumb, setCurrentThumb] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function load() {
      try {
        const data = await getAdminBlogBySlug(slug);
        const blog = data.blog || data;
        setForm({ title: blog.title, category: blog.category || "", excerpt: blog.excerpt || "", content: blog.content || "", author: blog.author || "", tags: blog.tags?.join(", ") || "", isPublished: blog.isPublished });
        setCurrentThumb(blog.thumbnail || "");
      } catch {} finally { setLoading(false); }
    }
    if (slug) load();
  }, [slug]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      if (thumbnail) fd.append("thumbnail", thumbnail);
      await updateBlog(slug, fd);
      router.push("/admin/blogs");
    } catch (err) {
      setError(err.message);
    } finally { setSaving(false); }
  };

  const header = (
    <PageHeader
      backHref="/admin/blogs"
      backLabel="Back to blog posts"
      eyebrow="Content"
      title="Edit Blog Post"
      description="Update the article, its listing card or its visibility."
    />
  );

  if (loading) {
    return (
      <div className="max-w-4xl space-y-6">
        {header}
        <SkeletonBlock className="h-[560px]" />
      </div>
    );
  }

  return (
    <div className="max-w-4xl space-y-6">
      {header}

      <Card>
        <form onSubmit={handleSubmit} className="divide-y divide-secondary-100">
          {error && (
            <div className="px-6 sm:px-8 pt-6">
              <FormError message={error} />
            </div>
          )}

          <FormSection title="Post details" hint="Title, category and byline shown on the article.">
            <div>
              <label className={labelClass}>Title *</label>
              <input type="text" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
            </div>
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className={labelClass}>Category</label>
                <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                  <option value="">Select</option>
                  {categories.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className={labelClass}>Author</label>
                <input type="text" value={form.author} onChange={(e) => setForm({ ...form, author: e.target.value })} />
              </div>
            </div>
          </FormSection>

          <FormSection title="Listing card" hint="The image and summary used on the Insights listing.">
            <div>
              <label className={labelClass}>Thumbnail</label>
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 rounded-xl border border-dashed border-secondary-300 bg-secondary-50 px-4 py-4">
                {currentThumb && !thumbnail && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={currentThumb} alt="Current thumbnail" className="w-32 h-20 object-cover rounded-lg border border-secondary-200 shrink-0" />
                )}
                <input type="file" accept="image/*" onChange={(e) => setThumbnail(e.target.files[0])} className={fileInputClass} />
              </div>
            </div>
            <div>
              <label className={labelClass}>Excerpt</label>
              <textarea value={form.excerpt} onChange={(e) => setForm({ ...form, excerpt: e.target.value })} rows={2} className="resize-none" />
            </div>
          </FormSection>

          <FormSection title="Article" hint="HTML tags are supported in the content.">
            <div>
              <label className={labelClass}>Content (HTML)</label>
              <textarea value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} rows={12} required className="resize-y font-mono text-xs" />
            </div>
            <div>
              <label className={labelClass}>Tags</label>
              <input type="text" value={form.tags} onChange={(e) => setForm({ ...form, tags: e.target.value })} />
            </div>
          </FormSection>

          <FormSection title="Visibility">
            <CheckboxRow
              id="pub"
              checked={form.isPublished}
              onChange={(e) => setForm({ ...form, isPublished: e.target.checked })}
              label="Published"
              hint="Untick to move this post back to drafts."
            />
          </FormSection>

          <div className="flex flex-wrap items-center justify-end gap-3 px-6 sm:px-8 py-4 bg-secondary-50 rounded-b-2xl">
            <Link href="/admin/blogs" className={pillSecondary}>Cancel</Link>
            <button type="submit" disabled={saving} className={pillPrimary}>
              <Save size={16} /> {saving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </Card>
    </div>
  );
}
