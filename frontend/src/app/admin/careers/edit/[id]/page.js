"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { Save } from "lucide-react";
import { getAdminCareerById, updateCareer } from "@/lib/adminApi";
import { PageHeader, Card, FormSection, CheckboxRow, SkeletonBlock, labelClass, pillPrimary, pillSecondary } from "@/components/admin/AdminUI";

export default function EditCareerPage() {
  const { id } = useParams();
  const router = useRouter();
  const [form, setForm] = useState({ title: "", department: "", location: "", type: "Full-time", description: "", requirements: "", isActive: true });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    async function load() {
      try {
        const data = await getAdminCareerById(id);
        const c = data.career || data;
        setForm({ title: c.title, department: c.department || "", location: c.location || "", type: c.type || "Full-time", description: c.description || "", requirements: c.requirements?.join("\n") || "", isActive: c.isActive });
      } catch {} finally { setLoading(false); }
    }
    if (id) load();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const data = { ...form, requirements: form.requirements.split("\n").filter(Boolean) };
      await updateCareer(id, data);
      router.push("/admin/careers");
    } catch {} finally { setSaving(false); }
  };

  const header = (
    <PageHeader
      backHref="/admin/careers"
      backLabel="Back to job openings"
      eyebrow="Recruitment"
      title="Edit Position"
      description="Update the role details or hide it from the Careers page."
    />
  );

  if (loading) {
    return (
      <div className="max-w-4xl space-y-6">
        {header}
        <SkeletonBlock className="h-[520px]" />
      </div>
    );
  }

  return (
    <div className="max-w-4xl space-y-6">
      {header}

      <Card>
        <form onSubmit={handleSubmit} className="divide-y divide-secondary-100">
          <FormSection title="Role details" hint="Basic information shown on the job card.">
            <div>
              <label className={labelClass}>Job Title *</label>
              <input type="text" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
            </div>
            <div className="grid sm:grid-cols-3 gap-5">
              <div>
                <label className={labelClass}>Department</label>
                <input type="text" value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })} />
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
              <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={6} className="resize-y" />
            </div>
            <div>
              <label className={labelClass}>Requirements (one per line)</label>
              <textarea value={form.requirements} onChange={(e) => setForm({ ...form, requirements: e.target.value })} rows={4} className="resize-y" />
            </div>
          </FormSection>

          <FormSection title="Visibility">
            <CheckboxRow
              id="active"
              checked={form.isActive}
              onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
              label="Active"
              hint="Active roles are visible on the Careers page."
            />
          </FormSection>

          <div className="flex flex-wrap items-center justify-end gap-3 px-6 sm:px-8 py-4 bg-secondary-50 rounded-b-2xl">
            <Link href="/admin/careers" className={pillSecondary}>Cancel</Link>
            <button type="submit" disabled={saving} className={pillPrimary}>
              <Save size={16} /> {saving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </Card>
    </div>
  );
}
