"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  MapPin,
  Briefcase,
  Clock,
  Search,
  X,
  Upload,
  CheckCircle,
  Leaf,
  Shield,
  Users,
  TrendingUp,
  Heart,
  ChevronDown,
  Truck,
} from "lucide-react";
import PageBanner from "@/components/ui/PageBanner";
import SectionHeading from "@/components/ui/SectionHeading";
import PillLink, { pillClasses } from "@/components/ui/PillLink";

const perks = [
  {
    icon: Leaf,
    title: "Purpose-Driven Work",
    desc: "Every day your work directly reduces landfill burden and recovers valuable resources for the circular economy.",
  },
  {
    icon: TrendingUp,
    title: "Growth Opportunities",
    desc: "We are scaling fast across India. Early joiners get front-row seats to shape teams, processes, and strategy.",
  },
  {
    icon: Shield,
    title: "Safety First Culture",
    desc: "ISO-certified facility with rigorous safety protocols, regular training, and health check-ups for every team member.",
  },
  {
    icon: Users,
    title: "Collaborative Team",
    desc: "A close-knit team where engineers, compliance experts, and field operators work shoulder-to-shoulder.",
  },
  {
    icon: Heart,
    title: "Employee Wellbeing",
    desc: "Health insurance, provident fund, paid leaves, and festival bonuses. We take care of our people.",
  },
  {
    icon: Briefcase,
    title: "Hands-On Impact",
    desc: "No red-tape culture. Propose an idea on Monday, pilot it on Wednesday, and see results by Friday.",
  },
];

function formatDate(dateStr) {
  if (!dateStr) return "";
  return new Date(dateStr).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function CareersPage() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeDept, setActiveDept] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedJob, setSelectedJob] = useState(null);
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [applyJob, setApplyJob] = useState(null);
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    phone: "",
    experience: "",
    coverLetter: "",
    resume: null,
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    fetch("/api/careers")
      .then((r) => r.json())
      .then((data) => {
        setJobs(data.careers || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const departments = ["All", ...new Set(jobs.map((j) => j.department).filter(Boolean))];

  const filtered = jobs.filter((j) => {
    const matchDept = activeDept === "All" || j.department === activeDept;
    const matchSearch =
      !searchQuery ||
      j.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (j.department || "").toLowerCase().includes(searchQuery.toLowerCase());
    return matchDept && matchSearch;
  });

  const handleApply = async (e) => {
    e.preventDefault();
    if (!applyJob) return;
    setSubmitting(true);

    const fd = new FormData();
    fd.append("name", formState.name);
    fd.append("email", formState.email);
    fd.append("phone", formState.phone);
    fd.append("experience", formState.experience);
    fd.append("coverLetter", formState.coverLetter);
    if (formState.resume) fd.append("resume", formState.resume);

    try {
      const res = await fetch(`/api/careers/${applyJob.id}/apply`, {
        method: "POST",
        body: fd,
      });
      if (res.ok) {
        setSubmitted(true);
      }
    } catch {
      // silent
    } finally {
      setSubmitting(false);
    }
  };

  const openApply = (job) => {
    setApplyJob(job);
    setShowApplyModal(true);
    setSubmitted(false);
    setFormState({ name: "", email: "", phone: "", experience: "", coverLetter: "", resume: null });
  };

  const closeApply = () => {
    setShowApplyModal(false);
    setApplyJob(null);
  };

  const inputCls =
    "w-full px-4 py-3 rounded-xl text-sm bg-secondary-50 border border-secondary-200 text-secondary-900 focus:bg-white";

  return (
    <>
      <PageBanner
        title="Build Your Career in Sustainable Recycling"
        eyebrow="Join Our Team"
        subtitle="Join a CPCB-authorized recycler making responsible waste management accessible across India."
        image="/images/career_hero_bg.webp"
        breadcrumbs={[{ label: "Careers" }]}
      >
        <PillLink href="#openings" variant="green">
          View Open Positions <ArrowRight size={16} />
        </PillLink>
        <PillLink href="/schedule-pickup" variant="ghost">
          <Truck size={16} /> Schedule a Free Pickup
        </PillLink>
      </PageBanner>

      {/* ── WHY JOIN US ── */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <SectionHeading eyebrow="Why Advait Green" title="More Than a Job. A Mission." className="mb-12" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {perks.map((perk, i) => (
              <motion.div
                key={perk.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.08, ease: [0.2, 0, 0, 1] }}
                className="group bg-white rounded-2xl p-7 shadow-card hover:shadow-xl border border-secondary-100 border-t-4 border-t-accent-500 hover:-translate-y-1 transition-all duration-300"
              >
                <span className="w-14 h-14 rounded-full bg-accent-50 text-accent-700 flex items-center justify-center mb-5 group-hover:bg-accent-600 group-hover:text-white transition-colors">
                  <perk.icon size={26} />
                </span>
                <h3 className="font-heading text-lg font-bold text-primary-800 mb-2">{perk.title}</h3>
                <p className="text-sm leading-relaxed text-secondary-600">{perk.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── OPEN POSITIONS ── */}
      <section id="openings" className="py-16 lg:py-24 bg-secondary-50" style={{ scrollMarginTop: "140px" }}>
        <div className="max-w-[1100px] mx-auto px-4 sm:px-6">
          <SectionHeading eyebrow="Open Positions" title="Current Openings" className="mb-10" />

          {/* Filters */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8 bg-white rounded-2xl p-4 shadow-card">
            <div className="flex flex-wrap gap-2">
              {departments.map((dept) => (
                <button
                  key={dept}
                  onClick={() => setActiveDept(dept)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                    activeDept === dept
                      ? "bg-accent-600 text-white"
                      : "bg-primary-50 text-primary-700 hover:bg-primary-100"
                  }`}
                >
                  {dept}
                </button>
              ))}
            </div>
            <div className="relative w-full sm:w-[280px] shrink-0">
              <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-secondary-400 pointer-events-none" />
              <input
                type="text"
                placeholder="Search roles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full !pl-10 !pr-4 !py-2.5 !rounded-full text-sm bg-secondary-50 border border-secondary-200"
              />
            </div>
          </div>

          {/* Job Listings */}
          {loading ? (
            <div className="text-center py-16">
              <div className="w-9 h-9 border-[3px] border-primary-100 border-t-accent-600 rounded-full animate-spin mx-auto" />
              <p className="mt-4 text-sm text-secondary-500">Loading openings...</p>
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-14 bg-white rounded-2xl shadow-card">
              <span className="mx-auto mb-4 w-16 h-16 rounded-full bg-primary-50 text-primary-600 flex items-center justify-center">
                <Briefcase size={28} />
              </span>
              <p className="font-heading text-lg font-bold text-primary-800 mb-2">No openings found</p>
              <p className="text-sm text-secondary-500 mb-6 px-4">
                {searchQuery
                  ? "Try a different search term."
                  : "We don't have openings in this department right now. Check back soon!"}
              </p>
              <PillLink href="mailto:careers@advaitgreen.com" external variant="outline">
                Send a Speculative Application <ArrowRight size={15} />
              </PillLink>
            </div>
          ) : (
            <div className="space-y-5">
              {filtered.map((job, i) => {
                const open = selectedJob === job.id;
                return (
                  <motion.div
                    key={job.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: i * 0.06 }}
                  >
                    <div
                      className={`rounded-2xl overflow-hidden bg-white border-t-4 transition-all duration-300 ${
                        open ? "border-accent-500 shadow-xl" : "border-primary-600 shadow-card hover:shadow-lg"
                      }`}
                    >
                      {/* Job Header - always visible */}
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-5 sm:p-7">
                        <button
                          onClick={() => setSelectedJob(open ? null : job.id)}
                          aria-expanded={open}
                          className="flex items-start gap-4 flex-1 min-w-0 text-left cursor-pointer"
                        >
                          <span className="hidden sm:flex w-12 h-12 rounded-xl bg-primary-50 text-primary-600 items-center justify-center shrink-0">
                            <Briefcase size={22} />
                          </span>
                          <div className="min-w-0">
                            <h3 className="font-heading text-lg sm:text-xl font-bold text-primary-800 mb-2.5 hover:text-accent-700 transition-colors">
                              {job.title}
                            </h3>
                            <div className="flex flex-wrap items-center gap-2 text-xs">
                              {job.department && (
                                <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-50 text-primary-700 px-3 py-1 font-medium">
                                  <Briefcase size={12} /> {job.department}
                                </span>
                              )}
                              <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-50 text-accent-800 px-3 py-1 font-medium">
                                <MapPin size={12} /> {job.location}
                              </span>
                              <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary-100 text-secondary-700 px-3 py-1 font-medium">
                                <Clock size={12} /> {job.type}
                              </span>
                              <span className="inline-flex items-center gap-1.5 text-secondary-500 px-1">
                                Posted {formatDate(job.createdAt)}
                              </span>
                            </div>
                          </div>
                        </button>
                        <div className="flex items-center gap-3 shrink-0">
                          <button
                            onClick={() => setSelectedJob(open ? null : job.id)}
                            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-700 hover:text-accent-700 cursor-pointer"
                          >
                            {open ? "Hide Details" : "View Details"}
                            <ChevronDown size={17} className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
                          </button>
                          <button onClick={() => openApply(job)} className={pillClasses("green", "!px-5 !py-2.5 cursor-pointer")}>
                            Apply <ArrowRight size={15} />
                          </button>
                        </div>
                      </div>

                      {/* Job Details - expandable */}
                      <div
                        className="overflow-hidden transition-all duration-300"
                        style={{ maxHeight: open ? "600px" : "0", opacity: open ? 1 : 0 }}
                      >
                        <div className="px-5 sm:px-7 pb-6 sm:pb-7 border-t border-secondary-100">
                          <div className="pt-5">
                            <p className="text-sm leading-relaxed mb-5 text-secondary-600">{job.description}</p>

                            {job.requirements && job.requirements.length > 0 && (
                              <>
                                <h4 className="font-heading text-base font-bold text-primary-800 mb-3">Requirements</h4>
                                <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2 mb-6">
                                  {job.requirements.map((req, ri) => (
                                    <li key={ri} className="flex items-start gap-2 text-sm text-secondary-600">
                                      <CheckCircle size={16} className="shrink-0 mt-0.5 text-accent-600" />
                                      {req}
                                    </li>
                                  ))}
                                </ul>
                              </>
                            )}

                            <button onClick={() => openApply(job)} className={pillClasses("green", "cursor-pointer")}>
                              Apply Now <ArrowRight size={15} />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* ── SPECULATIVE APPLICATION CTA ── */}
      <section className="relative py-14 lg:py-20 overflow-hidden bg-gradient-to-r from-primary-800 via-primary-700 to-accent-700">
        <div className="absolute -right-24 -top-24 w-80 h-80 rounded-full border-[40px] border-white/5" />
        <div className="relative max-w-[800px] mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-heading text-2xl sm:text-4xl font-bold tracking-tight text-white mb-4">
            Don&apos;t See the Right Role?
          </h2>
          <p className="text-white/80 text-sm sm:text-base max-w-[540px] mx-auto mb-8 leading-relaxed">
            We&apos;re always looking for talented people who share our passion for responsible recycling. Send us your CV
            and we&apos;ll reach out when a matching role opens up.
          </p>
          <PillLink href="mailto:careers@advaitgreen.com" external variant="white">
            Email Your CV <ArrowRight size={16} />
          </PillLink>
        </div>
      </section>

      {/* ── APPLICATION MODAL ── */}
      {showApplyModal && applyJob && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-primary-950/60 backdrop-blur-sm"
          onClick={closeApply}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="w-full max-w-[560px] max-h-[90vh] overflow-y-auto rounded-2xl bg-white shadow-2xl border-t-4 border-accent-500"
            onClick={(e) => e.stopPropagation()}
          >
            {submitted ? (
              <div className="text-center py-10 px-6">
                <span className="w-16 h-16 rounded-full bg-accent-50 text-accent-600 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle size={32} />
                </span>
                <h3 className="font-heading text-xl font-bold text-primary-800 mb-2">Application Submitted!</h3>
                <p className="text-sm text-secondary-600 mb-6">
                  Thank you for applying for <strong>{applyJob.title}</strong>. We&apos;ll review your application and get
                  back to you soon.
                </p>
                <button onClick={closeApply} className={pillClasses("navy", "cursor-pointer")}>
                  Close
                </button>
              </div>
            ) : (
              <>
                {/* Modal Header */}
                <div className="flex items-start justify-between gap-4 px-6 sm:px-7 pt-6 pb-5 border-b border-secondary-100">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-700 mb-1">Apply Now</p>
                    <h3 className="font-heading text-lg sm:text-xl font-bold text-primary-800">{applyJob.title}</h3>
                    <p className="text-xs mt-1 text-secondary-500">
                      {applyJob.department} &middot; {applyJob.location}
                    </p>
                  </div>
                  <button
                    onClick={closeApply}
                    aria-label="Close"
                    className="w-9 h-9 rounded-full bg-secondary-100 text-secondary-600 hover:bg-secondary-200 flex items-center justify-center cursor-pointer shrink-0"
                  >
                    <X size={18} />
                  </button>
                </div>

                {/* Application Form */}
                <form onSubmit={handleApply} className="space-y-4 px-6 sm:px-7 py-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold mb-1.5 text-primary-800">Full Name *</label>
                      <input
                        type="text"
                        required
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        className={inputCls}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1.5 text-primary-800">Email *</label>
                      <input
                        type="email"
                        required
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        className={inputCls}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold mb-1.5 text-primary-800">Phone *</label>
                      <input
                        type="tel"
                        required
                        value={formState.phone}
                        onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                        className={inputCls}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1.5 text-primary-800">Years of Experience</label>
                      <input
                        type="text"
                        value={formState.experience}
                        onChange={(e) => setFormState({ ...formState, experience: e.target.value })}
                        placeholder="e.g. 3 years"
                        className={inputCls}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold mb-1.5 text-primary-800">Resume / CV *</label>
                    <label
                      className={`flex items-center justify-center gap-2 w-full px-4 py-5 rounded-xl text-sm cursor-pointer transition-colors border-2 border-dashed ${
                        formState.resume
                          ? "border-accent-400 bg-accent-50 text-primary-800"
                          : "border-primary-200 bg-secondary-50 text-secondary-500 hover:border-accent-400"
                      }`}
                    >
                      <Upload size={17} className="text-accent-600" />
                      {formState.resume ? formState.resume.name : "Click to upload (PDF, DOC - max 5 MB)"}
                      <input
                        type="file"
                        accept=".pdf,.doc,.docx"
                        className="hidden"
                        onChange={(e) => setFormState({ ...formState, resume: e.target.files[0] || null })}
                      />
                    </label>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold mb-1.5 text-primary-800">Cover Letter (optional)</label>
                    <textarea
                      rows={3}
                      value={formState.coverLetter}
                      onChange={(e) => setFormState({ ...formState, coverLetter: e.target.value })}
                      placeholder="Tell us why you'd be a great fit..."
                      className={`${inputCls} resize-none`}
                    />
                  </div>

                  <button type="submit" disabled={submitting} className={pillClasses("green", "w-full !py-3.5 cursor-pointer")}>
                    {submitting ? "Submitting..." : "Submit Application"}
                    {!submitting && <ArrowRight size={15} />}
                  </button>
                </form>
              </>
            )}
          </motion.div>
        </div>
      )}
    </>
  );
}
