"use client";

import { useState, useEffect } from "react";
import { Truck, Mail, Phone, MapPin, Trash2, CheckCircle, Calendar, Package, CalendarDays, CheckCircle2 } from "lucide-react";
import { getPickupSubmissions, markPickupRead, deletePickup } from "@/lib/adminApi";
import { formatDate } from "@/lib/utils";
import { PageHeader, StatChips, Card, SkeletonList, EmptyState, initials, iconBtn } from "@/components/admin/AdminUI";

export default function AdminPickupsPage() {
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);

  // Initial load: loading already starts true, so only the async result sets state.
  useEffect(() => {
    getPickupSubmissions()
      .then((data) => setSubmissions(data.pickups || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const handleRead = async (id) => {
    await markPickupRead(id);
    setSubmissions(submissions.map((s) => s.id === id ? { ...s, isRead: true } : s));
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this request?")) return;
    await deletePickup(id);
    setSubmissions(submissions.filter((s) => s.id !== id));
  };

  const unread = submissions.filter((s) => !s.isRead).length;
  const scheduled = submissions.filter((s) => s.preferredDate).length;

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Enquiries"
        title="Pickup Requests"
        description="Collection requests from the Schedule a Pickup form."
      />

      {!loading && submissions.length > 0 && (
        <StatChips
          items={[
            { label: "Total", value: submissions.length },
            { label: "Unread", value: unread, tone: "accent" },
            { label: "With preferred date", value: scheduled, tone: "primary" },
          ]}
        />
      )}

      {loading ? (
        <SkeletonList count={4} className="h-[150px]" />
      ) : submissions.length === 0 ? (
        <EmptyState icon={Truck} title="No pickup requests yet" text="Requests from Schedule a Pickup will appear here." />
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
                    sub.isRead ? "bg-accent-50 text-accent-700" : "bg-accent-100 text-accent-800"
                  }`}
                >
                  {initials(sub.name)}
                </span>

                <div className="flex-1 min-w-0 space-y-2">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <h3 className="font-heading font-bold text-primary-800" style={{ fontSize: "1rem" }}>
                      {sub.name}
                    </h3>
                    {sub.organization && <span className="text-sm text-secondary-500">{sub.organization}</span>}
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
                    <span className="inline-flex items-center gap-1.5"><Phone size={12} /> {sub.phone}</span>
                    <span className="inline-flex items-center gap-1.5"><Mail size={12} /> {sub.email}</span>
                    <span className="inline-flex items-center gap-1.5"><MapPin size={12} /> {sub.city}, {sub.pincode}</span>
                    <span className="inline-flex items-center gap-1.5"><Calendar size={12} /> {formatDate(sub.createdAt)}</span>
                  </div>
                  {(sub.materialType || sub.quantity || sub.preferredDate) && (
                    <div className="flex flex-wrap gap-2 pt-0.5">
                      {sub.materialType && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-accent-50 px-2.5 py-0.5 text-xs font-semibold text-accent-800">
                          <Package size={11} /> {sub.materialType}
                        </span>
                      )}
                      {sub.quantity && (
                        <span className="rounded-full bg-secondary-100 px-2.5 py-0.5 text-xs font-medium text-secondary-600">
                          Qty: {sub.quantity}
                        </span>
                      )}
                      {sub.preferredDate && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-primary-50 px-2.5 py-0.5 text-xs font-medium text-primary-700">
                          <CalendarDays size={11} /> {sub.preferredDate} {sub.preferredTime || ""}
                        </span>
                      )}
                    </div>
                  )}
                  {(sub.address || sub.remarks) && (
                    <div className="text-sm bg-secondary-50 border border-secondary-100 rounded-xl px-4 py-3 space-y-1.5">
                      {sub.address && (
                        <p className="text-secondary-700">
                          <span className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-secondary-500">Address</span>
                          {sub.address}
                        </p>
                      )}
                      {sub.remarks && (
                        <p className="text-secondary-600">
                          <span className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-secondary-500">Remarks</span>
                          {sub.remarks}
                        </p>
                      )}
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  {!sub.isRead && (
                    <button
                      onClick={() => handleRead(sub.id)}
                      aria-label={`Mark request from ${sub.name} as read`}
                      title="Mark as read"
                      className={`${iconBtn} hover:bg-accent-50 hover:text-accent-700`}
                    >
                      <CheckCircle size={16} />
                    </button>
                  )}
                  <button
                    onClick={() => handleDelete(sub.id)}
                    aria-label={`Delete request from ${sub.name}`}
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
