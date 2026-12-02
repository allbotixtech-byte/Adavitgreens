"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  FileText, Image as ImageIcon, Briefcase, Users, MessageSquare, Truck, Bell, ArrowRight, ArrowLeft, ArrowUpRight,
  Mail, Lock, Eye, EyeOff, AlertCircle, Loader2, ShieldCheck, Plus, RefreshCw, CalendarDays, Inbox,
  ChevronRight, CheckCircle2, PenSquare,
} from "lucide-react";
import { adminLogin, getDashboardStats } from "@/lib/adminApi";
import useAdminAuth from "@/lib/useAdminAuth";

/**
 * Inline styles rather than Tailwind classes for the inputs: globals.css sets
 * unlayered `input[type=...]` rules, which outrank @layer utilities and would
 * otherwise override background, colour, radius AND padding — the last of
 * which collapses the left inset that makes room for the field icons.
 */
const inputStyle = {
  width: "100%",
  fontSize: "0.9375rem",
  color: "#ffffff",
  backgroundColor: "rgba(255,255,255,0.06)",
  border: "1px solid rgba(255,255,255,0.12)",
  borderRadius: "12px",
  padding: "0.85rem 2.75rem 0.85rem 2.9rem",
  outline: "none",
  transition: "border-color 160ms ease, box-shadow 160ms ease, background-color 160ms ease",
};

function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      // Fires ADMIN_AUTH_EVENT, which swaps the login form for the dashboard.
      await adminLogin(email, password);
    } catch (err) {
      setError(err.message || "Invalid credentials");
    } finally {
      setLoading(false);
    }
  };

  const focusOn = (e) => {
    e.target.style.borderColor = "var(--color-accent-500)";
    e.target.style.boxShadow = "0 0 0 3px rgba(57,217,0,0.15)";
    e.target.style.backgroundColor = "rgba(255,255,255,0.09)";
  };
  const focusOff = (e) => {
    e.target.style.borderColor = "rgba(255,255,255,0.12)";
    e.target.style.boxShadow = "none";
    e.target.style.backgroundColor = "rgba(255,255,255,0.06)";
  };

  return (
    <div
      className="relative min-h-screen flex items-center justify-center p-4 overflow-hidden"
      style={{ backgroundColor: "var(--color-primary-950)" }}
    >
      {/* Grid texture */}
      <div
        className="absolute inset-0 opacity-[0.035] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
      />
      {/* Brand glow */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: "-14%",
          left: "50%",
          transform: "translateX(-50%)",
          width: "760px",
          height: "760px",
          borderRadius: "9999px",
          background:
            "radial-gradient(circle, rgba(57,217,0,0.13) 0%, rgba(8,127,165,0.09) 42%, transparent 70%)",
          filter: "blur(10px)",
        }}
      />

      <div className="relative w-full max-w-[420px]">
        {/* Back to site */}
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs mb-6 transition-colors"
          style={{ color: "var(--color-secondary-400)" }}
        >
          <ArrowLeft size={13} /> Back to website
        </Link>

        <div className="text-center mb-7">
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4"
            style={{
              backgroundColor: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.12)",
            }}
          >
            <img src="/images/advait-mark.webp" alt="" className="w-10 h-10 object-contain" />
          </div>
          <h1 className="font-heading text-[26px] font-bold text-white mb-1.5 tracking-tight">
            Admin Console
          </h1>
          <p className="text-sm" style={{ color: "var(--color-secondary-400)" }}>
            Sign in to manage the Advait Green website
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl p-7 sm:p-8 space-y-5"
          style={{
            backgroundColor: "rgba(255,255,255,0.045)",
            border: "1px solid rgba(255,255,255,0.10)",
            backdropFilter: "blur(14px)",
            boxShadow: "0 24px 60px rgba(0,0,0,0.35)",
          }}
        >
          {error && (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-xl px-4 py-3 text-sm"
              style={{
                backgroundColor: "rgba(239,68,68,0.10)",
                border: "1px solid rgba(239,68,68,0.30)",
                color: "#fca5a5",
              }}
            >
              <AlertCircle size={16} className="shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <div>
            <label
              htmlFor="admin-email"
              className="block text-[11px] font-semibold uppercase tracking-[0.09em] mb-2"
              style={{ color: "var(--color-secondary-300)" }}
            >
              Email Address
            </label>
            <div className="relative">
              <Mail
                size={16}
                className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                style={{ color: "var(--color-secondary-500)" }}
              />
              <input
                id="admin-email"
                type="email"
                autoComplete="username"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onFocus={focusOn}
                onBlur={focusOff}
                required
                placeholder="admin@advaitgreen.com"
                style={inputStyle}
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="block text-[11px] font-semibold uppercase tracking-[0.09em] mb-2"
              style={{ color: "var(--color-secondary-300)" }}
            >
              Password
            </label>
            <div className="relative">
              <Lock
                size={16}
                className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                style={{ color: "var(--color-secondary-500)" }}
              />
              <input
                id="admin-password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onFocus={focusOn}
                onBlur={focusOff}
                required
                placeholder="Enter your password"
                style={inputStyle}
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-md transition-colors cursor-pointer"
                style={{ color: "var(--color-secondary-500)" }}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 rounded-xl font-semibold text-sm transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer disabled:cursor-not-allowed hover:-translate-y-0.5 disabled:hover:translate-y-0"
            style={{
              backgroundColor: loading ? "var(--color-accent-700)" : "var(--color-accent-600)",
              color: "#ffffff",
              opacity: loading ? 0.75 : 1,
              boxShadow: "0 8px 22px rgba(22,168,0,0.25)",
            }}
          >
            {loading ? (
              <>
                <Loader2 size={16} className="animate-spin" /> Signing in…
              </>
            ) : (
              <>
                Sign In <ArrowRight size={16} />
              </>
            )}
          </button>

          <div
            className="flex items-center justify-center gap-1.5 pt-1 text-[11px]"
            style={{ color: "var(--color-secondary-500)" }}
          >
            <ShieldCheck size={12} />
            Authorised access only. Activity is logged.
          </div>
        </form>

        <p
          className="text-center text-[10px] font-mono uppercase tracking-[0.09em] mt-6"
          style={{ color: "var(--color-secondary-700)" }}
        >
          Advait Green Recycling Private Limited
        </p>
      </div>
    </div>
  );
}

/* ───────────────────────────── DASHBOARD ───────────────────────────── */

const CHART_SERIES = [
  { key: "contacts", label: "Contact enquiries", color: "#087FA5" }, // primary-500
  { key: "pickups", label: "Pickup requests", color: "#16A800" }, // accent-600
];

const QUICK_ACTIONS = [
  { label: "Write a blog post", hint: "Publish news or a guide", href: "/admin/blogs/new", icon: PenSquare },
  { label: "Post a job opening", hint: "Add a role to Careers", href: "/admin/careers/new", icon: Briefcase },
  { label: "Upload to gallery", hint: "Add facility photos", href: "/admin/gallery", icon: ImageIcon },
  { label: "Review pickups", hint: "Confirm collection dates", href: "/admin/pickups", icon: Truck },
];

function timeAgo(date) {
  if (!date) return "";
  const s = Math.max(0, (Date.now() - new Date(date).getTime()) / 1000);
  if (s < 60) return "just now";
  if (s < 3600) return `${Math.floor(s / 60)}m ago`;
  if (s < 86400) return `${Math.floor(s / 3600)}h ago`;
  if (s < 86400 * 7) return `${Math.floor(s / 86400)}d ago`;
  return new Date(date).toLocaleDateString("en-IN", { day: "numeric", month: "short" });
}

function initials(name = "") {
  return (
    name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((p) => p[0]?.toUpperCase())
      .join("") || "?"
  );
}

function Card({ title, action, children, className = "" }) {
  return (
    <section className={`rounded-2xl bg-white border border-secondary-200 shadow-card ${className}`}>
      {(title || action) && (
        <header className="flex items-center justify-between gap-3 px-5 sm:px-6 pt-5 pb-4">
          <h2 className="font-heading font-bold text-primary-800" style={{ fontSize: "17px" }}>
            {title}
          </h2>
          {action}
        </header>
      )}
      {children}
    </section>
  );
}

function CardLink({ href, children }) {
  return (
    <Link href={href} className="inline-flex items-center gap-1 text-sm font-semibold text-accent-700 hover:text-accent-800">
      {children} <ArrowRight size={14} />
    </Link>
  );
}

function EmptyRow({ icon: Icon, title, text }) {
  return (
    <div className="flex flex-col items-center text-center px-6 py-10">
      <span className="w-12 h-12 rounded-full bg-primary-50 text-primary-600 flex items-center justify-center">
        <Icon size={22} strokeWidth={1.7} />
      </span>
      <p className="font-heading font-semibold text-primary-800 mt-3">{title}</p>
      <p className="text-sm text-secondary-500 mt-1 max-w-[280px]">{text}</p>
    </div>
  );
}

const KPI_TONES = {
  primary: "bg-primary-50 text-primary-600",
  accent: "bg-accent-50 text-accent-700",
  signal: "bg-signal-50 text-signal-700",
};

function KpiCard({ icon: Icon, label, value, sub, href, tone = "primary", badge }) {
  return (
    <Link
      href={href}
      className="group relative rounded-2xl bg-white border border-secondary-200 shadow-card p-4 sm:p-5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-card-hover hover:border-accent-300"
    >
      <div className="flex items-start justify-between">
        <span className={`w-11 h-11 rounded-xl flex items-center justify-center ${KPI_TONES[tone]}`}>
          <Icon size={20} strokeWidth={1.9} />
        </span>
        {badge > 0 ? (
          <span className="rounded-full bg-accent-600 text-white text-[11px] font-bold px-2 py-0.5">{badge} new</span>
        ) : (
          <ArrowUpRight size={18} className="text-secondary-300 group-hover:text-accent-600 transition-colors" />
        )}
      </div>
      <p className="font-heading font-bold text-[30px] leading-none text-primary-800 mt-5 tabular-nums">{value}</p>
      <p className="text-sm font-semibold text-secondary-700 mt-2">{label}</p>
      <p className="text-xs text-secondary-500 mt-0.5">{sub}</p>
    </Link>
  );
}

/** Grouped monthly bars: two series, one axis, hover tooltip, legend, screen-reader table. */
function ActivityChart({ data }) {
  const [hover, setHover] = useState(null);
  const max = Math.max(1, ...data.flatMap((d) => [d.contacts, d.pickups]));
  const top = max <= 4 ? 4 : Math.ceil(max / 4) * 4;
  const ticks = [top, (top * 3) / 4, top / 2, top / 4, 0];
  const empty = data.every((d) => !d.contacts && !d.pickups);

  return (
    <div className="px-5 sm:px-6 pb-6">
      <div className="flex flex-wrap items-center gap-x-5 gap-y-1 mb-4">
        {CHART_SERIES.map((s) => (
          <span key={s.key} className="inline-flex items-center gap-2 text-xs font-medium text-secondary-600">
            <span className="w-2.5 h-2.5 rounded-[3px]" style={{ backgroundColor: s.color }} />
            {s.label}
          </span>
        ))}
      </div>

      <div className="relative flex h-[240px]">
        {/* Y axis labels, aligned to the grid lines */}
        <div className="relative w-8 shrink-0 mr-2 mb-[24px] text-[11px] text-secondary-400 tabular-nums text-right">
          {ticks.map((t, i) => (
            <span key={t} className="absolute right-0 -translate-y-1/2" style={{ top: `${(i / (ticks.length - 1)) * 100}%` }}>
              {t}
            </span>
          ))}
        </div>

        <div className="relative flex-1">
          <div className="absolute inset-x-0 top-0 bottom-[24px] pointer-events-none">
            {ticks.map((t, i) => (
              <div
                key={t}
                className={`absolute inset-x-0 h-px ${i === ticks.length - 1 ? "bg-secondary-300" : "bg-secondary-100"}`}
                style={{ top: `${(i / (ticks.length - 1)) * 100}%` }}
              />
            ))}
          </div>

          <div className="absolute inset-0 flex">
            {data.map((m, i) => (
              <div
                key={`${m.label}-${m.year}`}
                className="relative flex-1 flex flex-col items-center"
                onMouseEnter={() => setHover(i)}
                onMouseLeave={() => setHover(null)}
              >
                <div
                  className={`relative flex-1 w-full flex items-end justify-center gap-[2px] rounded-t-lg transition-colors ${
                    hover === i ? "bg-primary-50/70" : ""
                  }`}
                >
                  {CHART_SERIES.map((s) => (
                    <div
                      key={s.key}
                      className="w-[clamp(8px,2.2vw,18px)] rounded-t-[4px] transition-[height] duration-500"
                      style={{ height: `${(m[s.key] / top) * 100}%`, backgroundColor: s.color, minHeight: m[s.key] ? 3 : 0 }}
                    />
                  ))}
                  {hover === i && !empty && (
                    <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 z-10 whitespace-nowrap rounded-xl bg-primary-950 text-white text-xs shadow-xl px-3 py-2.5 pointer-events-none">
                      <p className="font-semibold mb-1.5">
                        {m.label} {m.year}
                      </p>
                      {CHART_SERIES.map((s) => (
                        <p key={s.key} className="flex items-center gap-2 text-white/80">
                          <span className="w-2 h-2 rounded-[2px]" style={{ backgroundColor: s.color }} />
                          {s.label}
                          <span className="ml-auto pl-3 font-semibold text-white tabular-nums">{m[s.key]}</span>
                        </p>
                      ))}
                    </div>
                  )}
                </div>
                <span className={`h-[24px] pt-1.5 text-[11px] ${hover === i ? "text-primary-800 font-semibold" : "text-secondary-500"}`}>
                  {m.label}
                </span>
              </div>
            ))}
          </div>

          {empty && (
            <div className="absolute inset-x-0 top-0 bottom-[24px] flex items-center justify-center">
              <p className="rounded-full bg-white/90 border border-secondary-200 px-4 py-2 text-xs font-medium text-secondary-500">
                No enquiries or pickup requests in the last 6 months yet
              </p>
            </div>
          )}
        </div>
      </div>

      <table className="sr-only">
        <caption>Enquiries and pickup requests per month</caption>
        <thead>
          <tr>
            <th>Month</th>
            {CHART_SERIES.map((s) => (
              <th key={s.key}>{s.label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((m) => (
            <tr key={`${m.label}-${m.year}`}>
              <td>
                {m.label} {m.year}
              </td>
              {CHART_SERIES.map((s) => (
                <td key={s.key}>{m[s.key]}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function SkeletonBlock({ className }) {
  return <div className={`animate-pulse rounded-2xl bg-white border border-secondary-200 ${className}`} />;
}

function Dashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchStats = () =>
    getDashboardStats()
      .then((data) => {
        setStats(data);
        setError("");
      })
      .catch((err) => setError(err?.message || "Could not load dashboard data."))
      .finally(() => setLoading(false));

  const load = () => {
    setLoading(true);
    fetchStats();
  };

  // Initial load: state already starts as loading, so only the async result sets state.
  useEffect(() => {
    fetchStats();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const now = new Date();
  const hour = now.getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
  const today = now.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

  const s = stats || {};
  const week = s.newThisWeek || {};
  const blogTotal = s.blogs || 0;
  const publishedPct = blogTotal ? Math.round(((s.publishedBlogs || 0) / blogTotal) * 100) : 0;

  return (
    <div className="space-y-6">
      {/* ── Welcome banner ── */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-primary-950 via-primary-900 to-primary-700 px-6 py-7 sm:px-8 sm:py-8">
        <div className="absolute -right-20 -bottom-24 w-72 h-72 rounded-full border-[44px] border-accent-500/10" aria-hidden="true" />
        <div className="absolute right-40 -top-16 w-40 h-40 rounded-full border-[28px] border-white/5" aria-hidden="true" />
        <div className="absolute left-0 bottom-0 h-1 w-full bg-gradient-to-r from-accent-500 via-accent-400 to-primary-500" aria-hidden="true" />

        <div className="relative flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div>
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-accent-300">
              <CalendarDays size={14} /> {today}
            </p>
            <h1 className="font-heading font-bold text-white tracking-tight mt-2" style={{ fontSize: "clamp(1.5rem, 2.4vw, 2rem)" }}>
              {greeting}, Admin
            </h1>
            <p className="text-white/75 text-sm sm:text-base mt-1.5 max-w-[560px]">
              {loading
                ? "Loading today's overview…"
                : s.totalUnread > 0
                  ? `You have ${s.totalUnread} unread ${s.totalUnread === 1 ? "enquiry" : "enquiries"} waiting for a reply.`
                  : "You're all caught up. No unread enquiries right now."}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/admin/blogs/new"
              className="inline-flex items-center gap-2 rounded-full bg-accent-600 hover:bg-accent-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors"
            >
              <Plus size={16} /> New Blog Post
            </Link>
            <button
              onClick={load}
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 hover:bg-white/15 px-5 py-2.5 text-sm font-semibold text-white transition-colors cursor-pointer disabled:opacity-60"
            >
              <RefreshCw size={15} className={loading ? "animate-spin" : ""} /> Refresh
            </button>
          </div>
        </div>
      </section>

      {error && (
        <div role="alert" className="flex items-start gap-3 rounded-2xl px-4 py-3.5 text-sm border border-red-200 bg-red-50 text-red-700">
          <AlertCircle size={17} className="shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="font-semibold">Could not load dashboard</p>
            <p className="text-red-600">{error}</p>
          </div>
          <button onClick={load} className="shrink-0 px-3 py-1.5 rounded-lg text-xs font-semibold border border-red-200 cursor-pointer">
            Retry
          </button>
        </div>
      )}

      {/* ── KPIs ── */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-4 lg:gap-5">
        {loading ? (
          Array.from({ length: 4 }).map((_, i) => <SkeletonBlock key={i} className="h-[178px]" />)
        ) : (
          <>
            <KpiCard icon={MessageSquare} label="Contact Inquiries" value={s.contacts ?? 0} sub={`${week.contacts || 0} new this week`} href="/admin/contacts" badge={s.unreadContacts} />
            <KpiCard icon={Truck} label="Pickup Requests" value={s.pickups ?? 0} sub={`${week.pickups || 0} new this week`} href="/admin/pickups" tone="accent" badge={s.unreadPickups} />
            <KpiCard icon={Users} label="Job Applications" value={s.applications ?? 0} sub={`${week.applications || 0} new this week`} href="/admin/applications" tone="signal" />
            <KpiCard icon={Briefcase} label="Open Positions" value={s.careers ?? 0} sub={`${s.totalCareers || 0} roles in total`} href="/admin/careers" />
          </>
        )}
      </div>

      {/* ── Chart + content overview ── */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {loading ? (
          <>
            <SkeletonBlock className="h-[360px] xl:col-span-2" />
            <SkeletonBlock className="h-[360px]" />
          </>
        ) : (
          <>
            <Card
              className="xl:col-span-2"
              title="Enquiry Activity"
              action={<span className="text-xs font-medium text-secondary-500 rounded-full bg-secondary-100 px-3 py-1">Last 6 months</span>}
            >
              <ActivityChart data={s.activity || []} />
            </Card>

            <Card title="Website Content" action={<CardLink href="/admin/blogs">Manage</CardLink>}>
              <div className="px-5 sm:px-6 pb-6 space-y-4">
                <div className="rounded-xl bg-secondary-50 border border-secondary-100 p-4">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary-800">
                      <FileText size={16} className="text-primary-600" /> Blog posts
                    </span>
                    <span className="font-heading font-bold text-xl text-primary-800 tabular-nums">{blogTotal}</span>
                  </div>
                  <div
                    className="mt-3 h-2 rounded-full bg-secondary-200 overflow-hidden"
                    role="progressbar"
                    aria-valuenow={publishedPct}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label="Share of blog posts published"
                  >
                    <div className="h-full rounded-full bg-accent-600" style={{ width: `${publishedPct}%` }} />
                  </div>
                  <div className="mt-2 flex justify-between text-xs text-secondary-500">
                    <span>
                      <b className="text-primary-800">{s.publishedBlogs || 0}</b> published
                    </span>
                    <span>
                      <b className="text-primary-800">{s.draftBlogs || 0}</b> drafts
                    </span>
                  </div>
                </div>

                <ul className="divide-y divide-secondary-100">
                  {[
                    { icon: ImageIcon, label: "Gallery images", value: s.gallery ?? 0, href: "/admin/gallery" },
                    { icon: Briefcase, label: "Active job openings", value: s.careers ?? 0, href: "/admin/careers" },
                    { icon: Bell, label: "Unread enquiries", value: s.totalUnread ?? 0, href: "/admin/contacts" },
                  ].map((row) => (
                    <li key={row.label}>
                      <Link href={row.href} className="group flex items-center gap-3 py-3">
                        <span className="w-9 h-9 rounded-lg bg-primary-50 text-primary-600 flex items-center justify-center">
                          <row.icon size={17} />
                        </span>
                        <span className="flex-1 text-sm font-medium text-secondary-700 group-hover:text-accent-700">{row.label}</span>
                        <span className="font-heading font-bold text-primary-800 tabular-nums">{row.value}</span>
                        <ChevronRight size={15} className="text-secondary-300 group-hover:text-accent-600" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </Card>
          </>
        )}
      </div>

      {/* ── Recent enquiries + pickups ── */}
      {!loading && (
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <Card className="xl:col-span-2 overflow-hidden" title="Recent Contact Inquiries" action={<CardLink href="/admin/contacts">View all</CardLink>}>
            {s.recentContacts?.length ? (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-y border-secondary-100 bg-secondary-50 text-left text-[11px] uppercase tracking-[0.08em] text-secondary-500">
                      <th className="font-semibold px-5 sm:px-6 py-2.5">Name</th>
                      <th className="font-semibold px-3 py-2.5 hidden md:table-cell">Service</th>
                      <th className="font-semibold px-3 py-2.5">Status</th>
                      <th className="font-semibold px-5 sm:px-6 py-2.5 text-right">Received</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-secondary-100">
                    {s.recentContacts.map((c) => (
                      <tr key={c.id} className="hover:bg-secondary-50/70">
                        <td className="px-5 sm:px-6 py-3">
                          <div className="flex items-center gap-3 min-w-0">
                            <span className="w-9 h-9 rounded-full bg-primary-100 text-primary-700 font-semibold text-xs flex items-center justify-center shrink-0">
                              {initials(c.name)}
                            </span>
                            <span className="min-w-0">
                              <span className="block font-semibold text-primary-800 truncate">{c.name}</span>
                              <span className="block text-xs text-secondary-500 truncate">{c.company || c.email}</span>
                            </span>
                          </div>
                        </td>
                        <td className="px-3 py-3 hidden md:table-cell text-secondary-600">{c.service || "General"}</td>
                        <td className="px-3 py-3">
                          {c.isRead ? (
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary-100 px-2.5 py-1 text-xs font-medium text-secondary-600">
                              <CheckCircle2 size={12} /> Read
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-50 px-2.5 py-1 text-xs font-semibold text-accent-800">
                              <span className="w-1.5 h-1.5 rounded-full bg-accent-600" /> New
                            </span>
                          )}
                        </td>
                        <td className="px-5 sm:px-6 py-3 text-right text-xs text-secondary-500 whitespace-nowrap">{timeAgo(c.createdAt)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <EmptyRow icon={Inbox} title="No inquiries yet" text="Messages from the Contact page will appear here." />
            )}
          </Card>

          <Card title="Pickup Requests" action={<CardLink href="/admin/pickups">View all</CardLink>}>
            {s.recentPickups?.length ? (
              <ul className="px-5 sm:px-6 pb-4 divide-y divide-secondary-100">
                {s.recentPickups.map((p) => (
                  <li key={p.id} className="flex items-start gap-3 py-3">
                    <span className="w-9 h-9 rounded-lg bg-accent-50 text-accent-700 flex items-center justify-center shrink-0">
                      <Truck size={16} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center gap-2">
                        <span className="font-semibold text-sm text-primary-800 truncate">{p.organization || p.name}</span>
                        {!p.isRead && <span className="w-2 h-2 rounded-full bg-accent-600 shrink-0" aria-label="Unread" />}
                      </span>
                      <span className="block text-xs text-secondary-500 truncate">
                        {[p.materialType, p.city].filter(Boolean).join(" · ") || "Details in request"}
                      </span>
                      {p.preferredDate && (
                        <span className="mt-1 inline-flex items-center gap-1 text-[11px] font-medium text-primary-600">
                          <CalendarDays size={11} /> Preferred{" "}
                          {new Date(p.preferredDate).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
                        </span>
                      )}
                    </span>
                    <span className="text-[11px] text-secondary-400 whitespace-nowrap">{timeAgo(p.createdAt)}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <EmptyRow icon={Truck} title="No pickup requests" text="Requests from Schedule a Pickup will appear here." />
            )}
          </Card>
        </div>
      )}

      {/* ── Quick actions + blogs + applications ── */}
      {!loading && (
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <Card title="Quick Actions">
            <div className="px-5 sm:px-6 pb-6 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-1 gap-3">
              {QUICK_ACTIONS.map((a) => (
                <Link
                  key={a.label}
                  href={a.href}
                  className="group flex items-center gap-3 rounded-xl border border-secondary-200 p-3.5 transition-all hover:border-accent-400 hover:bg-accent-50/40"
                >
                  <span className="w-10 h-10 rounded-full bg-primary-800 text-white flex items-center justify-center shrink-0 group-hover:bg-accent-600 transition-colors">
                    <a.icon size={17} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold text-primary-800">{a.label}</span>
                    <span className="block text-xs text-secondary-500">{a.hint}</span>
                  </span>
                  <ArrowRight size={15} className="text-secondary-300 group-hover:text-accent-600 group-hover:translate-x-0.5 transition-all" />
                </Link>
              ))}
            </div>
          </Card>

          <Card title="Latest Blog Posts" action={<CardLink href="/admin/blogs">All posts</CardLink>}>
            {s.recentBlogs?.length ? (
              <ul className="px-5 sm:px-6 pb-4 divide-y divide-secondary-100">
                {s.recentBlogs.map((b) => (
                  <li key={b.id}>
                    <Link href={`/admin/blogs/edit/${b.slug}`} className="group flex items-start gap-3 py-3">
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-semibold text-primary-800 line-clamp-2 group-hover:text-accent-700">{b.title}</span>
                        <span className="mt-1 flex items-center gap-2 text-xs text-secondary-500">
                          {b.category && <span className="truncate">{b.category}</span>}
                          {b.createdAt && <span>· {timeAgo(b.createdAt)}</span>}
                        </span>
                      </span>
                      <span
                        className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                          b.isPublished ? "bg-accent-50 text-accent-800" : "bg-signal-50 text-signal-700"
                        }`}
                      >
                        {b.isPublished ? "Live" : "Draft"}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <EmptyRow icon={FileText} title="No posts yet" text="Write your first article for the Blog page." />
            )}
          </Card>

          <Card title="New Applications" action={<CardLink href="/admin/applications">View all</CardLink>}>
            {s.recentApplications?.length ? (
              <ul className="px-5 sm:px-6 pb-4 divide-y divide-secondary-100">
                {s.recentApplications.map((a) => (
                  <li key={a.id} className="flex items-center gap-3 py-3">
                    <span className="w-9 h-9 rounded-full bg-signal-50 text-signal-700 font-semibold text-xs flex items-center justify-center shrink-0">
                      {initials(a.name)}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-semibold text-primary-800 truncate">{a.name}</span>
                      <span className="block text-xs text-secondary-500 truncate">{a.position || "General application"}</span>
                    </span>
                    <span className="text-[11px] text-secondary-400 whitespace-nowrap">{timeAgo(a.createdAt)}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <EmptyRow icon={Users} title="No applications yet" text="Applications from the Careers page will appear here." />
            )}
          </Card>
        </div>
      )}
    </div>
  );
}

export default function AdminPage() {
  const isLoggedIn = useAdminAuth();

  if (isLoggedIn === null) return null;
  if (!isLoggedIn) return <LoginForm />;
  return <Dashboard />;
}
