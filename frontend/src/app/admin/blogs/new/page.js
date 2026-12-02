"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Save } from "lucide-react";
import { createBlog } from "@/lib/adminApi";
import {
  PageHeader, Card, FormSection, FormError, CheckboxRow, labelClass, fileInputClass, pillPrimary, pillSecondary,
} from "@/components/admin/AdminUI";

const categories = ["E-Waste", "Circular Economy", "EPR", "Data Security", "Sustainability", "Recycling Technology", "Responsible Business"];

export default function NewBlogPage() {
  const router = useRouter();
  const [form, setForm] = useState({ title: "", category: "", excerpt: "", content: "", author: "Advait Green Team", tags: "", isPublished: false });
  const [thumbnail, setThumbnail] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      if (thumbnail) fd.append("thumbnail", thumbnail);
      await createBlog(fd);
      router.push("/admin/blogs");
    } catch (err) {
      setError(err.message);
    } finally { setLoading(false); }
  };

  return (
    <div className="max-w-4xl space-y-6">
      <PageHeader
        backHref="/admin/blogs"
        backLabel="Back to blog posts"
        eyebrow="Content"
        title="New Blog Post"
        description="Draft an article and publish it now or later."
      />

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
              <input type="text" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required placeholder="Blog post title" />
            </div>
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className={labelClass}>Category *</label>
                <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} required>
                  <option value="">Select category</option>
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
              <label className={labelClass}>Thumbnail Image</label>
              <div className="rounded-xl border border-dashed border-secondary-300 bg-secondary-50 px-4 py-4">
                <input type="file" accept="image/*" onChange={(e) => setThumbnail(e.target.files[0])} className={fileInputClass} />
              </div>
            </div>
            <div>
              <label className={labelClass}>Excerpt</label>
              <textarea value={form.excerpt} onChange={(e) => setForm({ ...form, excerpt: e.target.value })} rows={2} placeholder="Short summary for listing cards" className="resize-none" />
            </div>
          </FormSection>

          <FormSection title="Article" hint="HTML tags are supported in the content.">
            <div>
              <label className={labelClass}>Content * (HTML supported)</label>
              <textarea value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} rows={12} required placeholder="Write your blog content here. HTML tags are supported." className="resize-y font-mono text-xs" />
            </div>
            <div>
              <label className={labelClass}>Tags (comma separated)</label>
              <input type="text" value={form.tags} onChange={(e) => setForm({ ...form, tags: e.target.value })} placeholder="e-waste, recycling, circular-economy" />
            </div>
          </FormSection>

          <FormSection title="Visibility">
            <CheckboxRow
              id="published"
              checked={form.isPublished}
              onChange={(e) => setForm({ ...form, isPublished: e.target.checked })}
              label="Publish immediately"
              hint="Leave unticked to save as a draft."
            />
          </FormSection>

          <div className="flex flex-wrap items-center justify-end gap-3 px-6 sm:px-8 py-4 bg-secondary-50 rounded-b-2xl">
            <Link href="/admin/blogs" className={pillSecondary}>Cancel</Link>
            <button type="submit" disabled={loading} className={pillPrimary}>
              <Save size={16} /> {loading ? "Creating..." : "Create Post"}
            </button>
          </div>
        </form>
      </Card>
    </div>
  );
}
