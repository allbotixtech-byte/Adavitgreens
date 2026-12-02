"use client";

import { useState, useEffect } from "react";
import { Download, Mail, Phone, Briefcase, Calendar, Clock, Users } from "lucide-react";
import { getApplications } from "@/lib/adminApi";
import { formatDate } from "@/lib/utils";
import { PageHeader, StatChips, Card, SkeletonList, EmptyState, initials } from "@/components/admin/AdminUI";

export default function AdminApplicationsPage() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getApplications()
      .then((data) => setApplications(data.applications || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const withResume = applications.filter((a) => a.resumeUrl).length;
  const roles = new Set(applications.map((a) => a.careerTitle).filter(Boolean)).size;

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Recruitment"
        title="Job Applications"
        description="Candidates who applied through the Careers page."
      />

      {!loading && applications.length > 0 && (
        <StatChips
          items={[
            { label: "Applications", value: applications.length },
            { label: "With resume", value: withResume, tone: "accent" },
            { label: roles === 1 ? "Role" : "Roles", value: roles, tone: "primary" },
          ]}
        />
      )}

      {loading ? (
        <SkeletonList count={4} className="h-[110px]" />
      ) : applications.length === 0 ? (
        <EmptyState icon={Users} title="No applications received yet" text="Applications from the Careers page will appear here." />
      ) : (
        <div className="space-y-3">
          {applications.map((app) => (
            <Card key={app.id} className="p-5 transition-all hover:shadow-card-hover hover:border-primary-200">
              <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                <span className="w-11 h-11 rounded-full bg-signal-50 text-signal-700 font-heading font-bold text-sm flex items-center justify-center shrink-0">
                  {initials(app.name)}
                </span>

                <div className="flex-1 min-w-0 space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-heading font-bold text-primary-800" style={{ fontSize: "1rem" }}>
                      {app.name}
                    </h3>
                    {app.careerTitle && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-primary-50 px-2.5 py-0.5 text-xs font-medium text-primary-700">
                        <Briefcase size={11} /> {app.careerTitle}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-secondary-500">
                    <span className="inline-flex items-center gap-1.5">
                      <Mail size={12} /> {app.email}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Phone size={12} /> {app.phone}
                    </span>
                    {app.experience && (
                      <span className="inline-flex items-center gap-1.5">
                        <Clock size={12} /> Exp: {app.experience}
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar size={12} /> {formatDate(app.createdAt)}
                    </span>
                  </div>
                  {app.coverLetter && (
                    <p className="text-sm text-secondary-600 bg-secondary-50 border border-secondary-100 rounded-xl px-4 py-3 line-clamp-3">
                      {app.coverLetter}
                    </p>
                  )}
                </div>

                {app.resumeUrl && (
                  <a
                    href={app.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="self-start shrink-0 inline-flex items-center gap-2 rounded-full bg-accent-600 hover:bg-accent-700 text-white px-4 py-2 text-xs font-semibold transition-colors"
                  >
                    <Download size={14} /> Resume
                  </a>
                )}
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
