"use client";

import { useState, useEffect } from "react";
import { Mail, Phone, MapPin, Trash2, CheckCircle, Calendar, Inbox, CheckCircle2 } from "lucide-react";
import { getContactSubmissions, markContactRead, deleteContact } from "@/lib/adminApi";
import { formatDate } from "@/lib/utils";
import { PageHeader, StatChips, Card, SkeletonList, EmptyState, initials, iconBtn } from "@/components/admin/AdminUI";

export default function AdminContactsPage() {
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);

  // Initial load: loading already starts true, so only the async result sets state.
  useEffect(() => {
    getContactSubmissions()
      .then((data) => setSubmissions(data.contacts || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const handleRead = async (id) => {
    await markContactRead(id);
    setSubmissions(submissions.map((s) => s.id === id ? { ...s, isRead: true } : s));
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this submission?")) return;
    await deleteContact(id);
    setSubmissions(submissions.filter((s) => s.id !== id));
  };

  const unread = submissions.filter((s) => !s.isRead).length;

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Enquiries"
        title="Contact Inquiries"
        description="Messages sent through the Contact page."
      />

      {!loading && submissions.length > 0 && (
        <StatChips
          items={[
            { label: "Total", value: submissions.length },
            { label: "Unread", value: unread, tone: "accent" },
            { label: "Read", value: submissions.length - unread },
          ]}
        />
      )}

      {loading ? (
        <SkeletonList count={4} className="h-[130px]" />
      ) : submissions.length === 0 ? (
        <EmptyState icon={Inbox} title="No contact submissions yet" text="Messages from the Contact page will appear here." />
      ) : (
        <div className="space-y-3">
          {submissions.map((sub) => (
            <Card
              key={sub.id}
              className={`p-5 transition-all hover:shadow-card-hover ${!sub.isRead ? "border-l-4 border-l-accent-500" : ""}`}
            >
              <div className="flex items-start gap-4">
                <span
                  className={`w-11 h-11 rounded-full font-heading font-bold text-sm flex items-center justify-center shrink-0 ${
                    sub.isRead ? "bg-primary-50 text-primary-600" : "bg-primary-100 text-primary-700"
                  }`}
                >
                  {initials(sub.name)}
                </span>

                <div className="flex-1 min-w-0 space-y-2">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <h3 className="font-heading font-bold text-primary-800" style={{ fontSize: "1rem" }}>
                      {sub.name}
                    </h3>
                    {sub.company && <span className="text-sm text-secondary-500">{sub.company}</span>}
                    {sub.isRead ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-secondary-100 px-2.5 py-0.5 text-xs font-medium text-secondary-600">
                        <CheckCircle2 size={11} /> Read
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-50 px-2.5 py-0.5 text-xs font-semibold text-accent-800">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent-600" /> New
                      </span>
                    )}
                  </div>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-secondary-500">
                    <span className="inline-flex items-center gap-1.5"><Mail size={12} /> {sub.email}</span>
                    <span className="inline-flex items-center gap-1.5"><Phone size={12} /> {sub.phone}</span>
                    {sub.city && <span className="inline-flex items-center gap-1.5"><MapPin size={12} /> {sub.city}</span>}
                    <span className="inline-flex items-center gap-1.5"><Calendar size={12} /> {formatDate(sub.createdAt)}</span>
                    {sub.service && (
                      <span className="rounded-full bg-primary-50 px-2.5 py-0.5 font-medium text-primary-700">{sub.service}</span>
                    )}
                  </div>
                  {sub.message && (
                    <p className="text-sm text-secondary-700 bg-secondary-50 border border-secondary-100 rounded-xl px-4 py-3 whitespace-pre-line">
                      {sub.message}
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  {!sub.isRead && (
                    <button
                      onClick={() => handleRead(sub.id)}
                      aria-label={`Mark message from ${sub.name} as read`}
                      title="Mark as read"
                      className={`${iconBtn} hover:bg-accent-50 hover:text-accent-700`}
                    >
                      <CheckCircle size={16} />
                    </button>
                  )}
                  <button
                    onClick={() => handleDelete(sub.id)}
                    aria-label={`Delete message from ${sub.name}`}
                    title="Delete"
                    className={`${iconBtn} hover:bg-red-50 hover:text-red-600`}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
