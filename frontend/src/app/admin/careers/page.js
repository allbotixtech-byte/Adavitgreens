"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Plus, Edit, Trash2, MapPin, Briefcase } from "lucide-react";
import { getAdminCareers, deleteCareer } from "@/lib/adminApi";
import { PageHeader, StatChips, Card, SkeletonBlock, EmptyState, pillPrimary, iconBtn } from "@/components/admin/AdminUI";

export default function AdminCareersPage() {
  const [careers, setCareers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Initial load: loading already starts true, so only the async result sets state.
  useEffect(() => {
    getAdminCareers()
      .then((data) => setCareers(data.careers || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const handleDelete = async (id) => {
    if (!confirm("Delete this position?")) return;
    try {
      await deleteCareer(id);
      setCareers(careers.filter((c) => c.id !== id));
    } catch {}
  };

  const active = careers.filter((c) => c.isActive).length;

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Recruitment"
        title="Job Openings"
        description="Positions listed on the Careers page."
        actions={
          <Link href="/admin/careers/new" className={pillPrimary}>
            <Plus size={16} /> New Position
          </Link>
        }
      />

      {!loading && careers.length > 0 && (
        <StatChips
          items={[
            { label: "Total", value: careers.length },
            { label: "Active", value: active, tone: "accent" },
            { label: "Closed", value: careers.length - active },
          ]}
        />
      )}

      {loading ? (
        <SkeletonBlock className="h-[320px]" />
      ) : careers.length === 0 ? (
        <EmptyState
          icon={Briefcase}
          title="No positions created yet"
          text="Add a role and it will appear on the Careers page."
          action={
            <Link href="/admin/careers/new" className={pillPrimary}>
              <Plus size={16} /> Create Position
            </Link>
          }
        />
      ) : (
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-secondary-100 bg-secondary-50 text-left text-[11px] uppercase tracking-[0.08em] text-secondary-500">
                  <th className="font-semibold px-5 sm:px-6 py-3">Position</th>
                  <th className="font-semibold px-3 py-3 hidden md:table-cell">Department</th>
                  <th className="font-semibold px-3 py-3 hidden sm:table-cell">Location</th>
                  <th className="font-semibold px-3 py-3">Status</th>
                  <th className="font-semibold px-5 sm:px-6 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-secondary-100">
                {careers.map((career) => (
                  <tr key={career.id} className="hover:bg-secondary-50/70 transition-colors">
                    <td className="px-5 sm:px-6 py-3.5">
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="w-9 h-9 rounded-lg bg-primary-50 text-primary-600 flex items-center justify-center shrink-0">
                          <Briefcase size={16} />
                        </span>
                        <span className="min-w-0">
                          <span className="block font-semibold text-primary-800 truncate">{career.title}</span>
                          {career.type && <span className="block text-xs text-secondary-500">{career.type}</span>}
                        </span>
                      </div>
                    </td>
                    <td className="px-3 py-3.5 hidden md:table-cell text-secondary-600">{career.department || "-"}</td>
                    <td className="px-3 py-3.5 hidden sm:table-cell text-secondary-600">
                      {career.location ? (
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin size={13} className="text-secondary-400" /> {career.location}
                        </span>
                      ) : (
                        "-"
                      )}
                    </td>
                    <td className="px-3 py-3.5">
                      {career.isActive ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-50 px-2.5 py-0.5 text-xs font-semibold text-accent-800">
                          <span className="w-1.5 h-1.5 rounded-full bg-accent-600" /> Active
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary-100 px-2.5 py-0.5 text-xs font-medium text-secondary-600">
                          <span className="w-1.5 h-1.5 rounded-full bg-secondary-400" /> Closed
                        </span>
                      )}
                    </td>
                    <td className="px-5 sm:px-6 py-3.5">
                      <div className="flex items-center justify-end gap-1">
                        <Link
                          href={`/admin/careers/edit/${career.id}`}
                          aria-label={`Edit "${career.title}"`}
                          title="Edit"
                          className={`${iconBtn} hover:bg-accent-50 hover:text-accent-700`}
                        >
                          <Edit size={16} />
                        </Link>
                        <button
                          onClick={() => handleDelete(career.id)}
                          aria-label={`Delete "${career.title}"`}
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
