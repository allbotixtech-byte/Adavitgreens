"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Plus, Edit, Trash2, Eye, Calendar, FileText } from "lucide-react";
import { getAdminBlogs, deleteBlog } from "@/lib/adminApi";
import { formatDate } from "@/lib/utils";
import { PageHeader, StatChips, Card, SkeletonBlock, EmptyState, pillPrimary, iconBtn } from "@/components/admin/AdminUI";

export default function AdminBlogsPage() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  // Initial load: loading already starts true, so only the async result sets state.
  useEffect(() => {
    getAdminBlogs()
      .then((data) => setBlogs(data.blogs || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const handleDelete = async (slug) => {
    if (!confirm("Delete this blog post?")) return;
    try {
      await deleteBlog(slug);
      setBlogs(blogs.filter((b) => b.slug !== slug));
    } catch {}
  };

  const published = blogs.filter((b) => b.isPublished).length;

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Content"
        title="Blog Posts"
        description="Write, edit and publish articles for the Insights section."
        actions={
          <Link href="/admin/blogs/new" className={pillPrimary}>
            <Plus size={16} /> New Post
          </Link>
        }
      />

      {!loading && blogs.length > 0 && (
        <StatChips
          items={[
            { label: "Total", value: blogs.length },
            { label: "Published", value: published, tone: "accent" },
            { label: "Drafts", value: blogs.length - published, tone: "signal" },
          ]}
        />
      )}

      {loading ? (
        <SkeletonBlock className="h-[360px]" />
      ) : blogs.length === 0 ? (
        <EmptyState
          icon={FileText}
          title="No blog posts yet"
          text="Write your first article for the Insights page."
          action={
            <Link href="/admin/blogs/new" className={pillPrimary}>
              <Plus size={16} /> Create First Post
            </Link>
          }
        />
      ) : (
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-secondary-100 bg-secondary-50 text-left text-[11px] uppercase tracking-[0.08em] text-secondary-500">
                  <th className="font-semibold px-5 sm:px-6 py-3">Title</th>
                  <th className="font-semibold px-3 py-3 hidden md:table-cell">Category</th>
                  <th className="font-semibold px-3 py-3">Status</th>
                  <th className="font-semibold px-3 py-3 hidden sm:table-cell">Date</th>
                  <th className="font-semibold px-5 sm:px-6 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-secondary-100">
                {blogs.map((blog) => (
                  <tr key={blog.id} className="hover:bg-secondary-50/70 transition-colors">
                    <td className="px-5 sm:px-6 py-3.5">
                      <p className="font-semibold text-primary-800 line-clamp-1">{blog.title}</p>
                    </td>
                    <td className="px-3 py-3.5 hidden md:table-cell">
                      <span className="inline-flex rounded-full bg-primary-50 px-2.5 py-0.5 text-xs font-medium text-primary-700">
                        {blog.category || "-"}
                      </span>
                    </td>
                    <td className="px-3 py-3.5">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                          blog.isPublished ? "bg-accent-50 text-accent-800" : "bg-signal-50 text-signal-700"
                        }`}
                      >
                        <span className={`w-1.5 h-1.5 rounded-full ${blog.isPublished ? "bg-accent-600" : "bg-signal-500"}`} />
                        {blog.isPublished ? "Published" : "Draft"}
                      </span>
                    </td>
                    <td className="px-3 py-3.5 hidden sm:table-cell text-xs text-secondary-500 whitespace-nowrap">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar size={12} /> {formatDate(blog.createdAt)}
                      </span>
                    </td>
                    <td className="px-5 sm:px-6 py-3.5">
                      <div className="flex items-center justify-end gap-1">
                        <Link
                          href={`/insights/${blog.slug}`}
                          target="_blank"
                          aria-label={`View "${blog.title}" on the website`}
                          title="View on website"
                          className={`${iconBtn} hover:bg-primary-50 hover:text-primary-600`}
                        >
                          <Eye size={16} />
                        </Link>
                        <Link
                          href={`/admin/blogs/edit/${blog.slug}`}
                          aria-label={`Edit "${blog.title}"`}
                          title="Edit"
                          className={`${iconBtn} hover:bg-accent-50 hover:text-accent-700`}
                        >
                          <Edit size={16} />
                        </Link>
                        <button
                          onClick={() => handleDelete(blog.slug)}
                          aria-label={`Delete "${blog.title}"`}
                          title="Delete"
                          className={`${iconBtn} hover:bg-red-50 hover:text-red-600`}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  );
}
