"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Save } from "lucide-react";
import { createCareer } from "@/lib/adminApi";
import { PageHeader, Card, FormSection, CheckboxRow, labelClass, pillPrimary, pillSecondary } from "@/components/admin/AdminUI";

export default function NewCareerPage() {
  const router = useRouter();
  const [form, setForm] = useState({ title: "", department: "", location: "Mahesana, Gujarat", type: "Full-time", description: "", requirements: "", isActive: true });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = { ...form, requirements: form.requirements.split("\n").filter(Boolean) };
      await createCareer(data);
      router.push("/admin/careers");
    } catch {} finally { setLoading(false); }
  };

  return (
    <div className="max-w-4xl space-y-6">
      <PageHeader
        backHref="/admin/careers"
        backLabel="Back to job openings"
        eyebrow="Recruitment"
        title="New Position"
        description="Add a role to the Careers page."
      />

      <Card>
        <form onSubmit={handleSubmit} className="divide-y divide-secondary-100">
          <FormSection title="Role details" hint="Basic information shown on the job card.">
            <div>
              <label className={labelClass}>Job Title *</label>
              <input type="text" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required placeholder="E-Waste Operations Supervisor" />
            </div>
            <div className="grid sm:grid-cols-3 gap-5">
              <div>
                <label className={labelClass}>Department</label>
                <input type="text" value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })} placeholder="Operations" />
              </div>
              <div>
                <label className={labelClass}>Location</label>
                <input type="text" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
              </div>
              <div>
                <label className={labelClass}>Type</label>
                <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
                  <option value="Full-time">Full-time</option>
                  <option value="Part-time">Part-time</option>
                  <option value="Internship">Internship</option>
                  <option value="Contract">Contract</option>
                </select>
              </div>
            </div>
          </FormSection>

          <FormSection title="Job description" hint="Description supports HTML. List one requirement per line.">
            <div>
              <label className={labelClass}>Description (HTML)</label>
              <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={6} placeholder="Full job description" className="resize-y" />
            </div>
            <div>
              <label className={labelClass}>Requirements (one per line)</label>
              <textarea value={form.requirements} onChange={(e) => setForm({ ...form, requirements: e.target.value })} rows={4} placeholder="2+ years experience&#10;Knowledge of e-waste handling&#10;..." className="resize-y" />
            </div>
          </FormSection>

          <FormSection title="Visibility">
            <CheckboxRow
              id="active"
              checked={form.isActive}
              onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
              label="Active (visible on website)"
              hint="Untick to keep the role hidden from the Careers page."
            />
          </FormSection>

          <div className="flex flex-wrap items-center justify-end gap-3 px-6 sm:px-8 py-4 bg-secondary-50 rounded-b-2xl">
            <Link href="/admin/careers" className={pillSecondary}>Cancel</Link>
            <button type="submit" disabled={loading} className={pillPrimary}>
              <Save size={16} /> {loading ? "Creating..." : "Create Position"}
            </button>
          </div>
        </form>
      </Card>
    </div>
  );
}
