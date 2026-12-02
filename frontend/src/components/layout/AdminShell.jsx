"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import {
  LayoutDashboard, FileText, Image as ImageIcon, Briefcase, Users,
  MessageSquare, Truck, LogOut, ChevronRight, Menu, X, Bell, ExternalLink,
  PanelLeftClose, PanelLeftOpen,
} from "lucide-react";
import { adminLogout, getDashboardStats } from "@/lib/adminApi";
import useAdminAuth from "@/lib/useAdminAuth";

const NAV_GROUPS = [
  {
    title: "Overview",
    links: [{ label: "Dashboard", href: "/admin", icon: LayoutDashboard }],
  },
  {
    title: "Content",
    links: [
      { label: "Blog Posts", href: "/admin/blogs", icon: FileText },
      { label: "Gallery", href: "/admin/gallery", icon: ImageIcon },
    ],
  },
  {
    title: "Recruitment",
    links: [
      { label: "Job Openings", href: "/admin/careers", icon: Briefcase },
      { label: "Applications", href: "/admin/applications", icon: Users },
    ],
  },
  {
    title: "Enquiries",
    links: [
      { label: "Contact Inquiries", href: "/admin/contacts", icon: MessageSquare, badgeKey: "unreadContacts" },
      { label: "Pickup Requests", href: "/admin/pickups", icon: Truck, badgeKey: "unreadPickups" },
    ],
  },
];

const ALL_LINKS = NAV_GROUPS.flatMap((g) => g.links);

function pageTitle(pathname) {
  if (pathname === "/admin") return { section: "Overview", title: "Dashboard" };
  const link = [...ALL_LINKS].reverse().find((l) => l.href !== "/admin" && pathname.startsWith(l.href));
  const group = NAV_GROUPS.find((g) => g.links.includes(link));
  let title = link?.label || "Admin";
  if (pathname.includes("/new")) title = `New ${link?.label === "Blog Posts" ? "Blog Post" : "Job Opening"}`;
  if (pathname.includes("/edit/")) title = `Edit ${link?.label === "Blog Posts" ? "Blog Post" : "Job Opening"}`;
  return { section: group?.title || "Admin", title, parent: pathname.match(/\/(new|edit)/) ? link : null };
}

export default function AdminShell({ children }) {
  const pathname = usePathname();
  const isLoggedIn = useAdminAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [counts, setCounts] = useState(null);
  const [lastPath, setLastPath] = useState(pathname);

  // Close the mobile drawer on navigation (render-time adjustment, not an effect).
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMobileOpen(false);
  }

  // Refresh unread badges whenever the page changes.
  useEffect(() => {
    if (!isLoggedIn) return;
    let cancelled = false;
    getDashboardStats()
      .then((s) => { if (!cancelled) setCounts(s); })
      .catch(() => {});
    return () => { cancelled = true; };
  }, [isLoggedIn, pathname]);

  // Not logged in: the page renders its own login form, full-screen.
  if (!isLoggedIn) return <>{children}</>;

  const isActive = (href) => (href === "/admin" ? pathname === "/admin" : pathname.startsWith(href));
  const { section, title, parent } = pageTitle(pathname);
  const unread = counts?.totalUnread || 0;

  const sidebar = (isMobile) => {
    const narrow = collapsed && !isMobile;
    return (
      <div className="flex flex-col h-full">
        {/* Brand */}
        <div className={`flex items-center gap-3 h-[72px] shrink-0 border-b border-white/10 ${narrow ? "justify-center px-2" : "px-5"}`}>
          <Link href="/admin" className="flex items-center gap-3 min-w-0">
            <span className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shrink-0 shadow-sm">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/advait-mark.webp" alt="" className="w-7 h-7 object-contain" />
            </span>
            {!narrow && (
              <span className="min-w-0">
                <span className="block font-heading font-bold text-[15px] text-white leading-tight truncate">Advait Green</span>
                <span className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-accent-400">Admin Panel</span>
              </span>
            )}
          </Link>
          {isMobile && (
            <button onClick={() => setMobileOpen(false)} aria-label="Close menu" className="ml-auto p-2 rounded-lg text-white/70 hover:bg-white/10 cursor-pointer">
              <X size={18} />
            </button>
          )}
        </div>

        {/* Nav */}
        <nav className={`flex-1 overflow-y-auto py-5 ${narrow ? "px-2" : "px-3"}`} aria-label="Admin">
          {NAV_GROUPS.map((group) => (
            <div key={group.title} className="mb-5 last:mb-0">
              {narrow ? (
                <div className="mx-3 mb-2 h-px bg-white/10" />
              ) : (
                <p className="px-3 mb-2 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-white/40">{group.title}</p>
              )}
              <ul className="space-y-1">
                {group.links.map((link) => {
                  const active = isActive(link.href);
                  const badge = link.badgeKey ? counts?.[link.badgeKey] || 0 : 0;
                  return (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        title={narrow ? link.label : undefined}
                        aria-current={active ? "page" : undefined}
                        className={`relative flex items-center gap-3 rounded-xl text-sm font-medium transition-colors ${
                          narrow ? "justify-center h-11" : "px-3 py-2.5"
                        } ${active ? "bg-white/10 text-white" : "text-white/65 hover:text-white hover:bg-white/5"}`}
                      >
                        {active && <span className="absolute left-0 top-2 bottom-2 w-[3px] rounded-r-full bg-accent-500" aria-hidden="true" />}
                        <link.icon size={18} className={active ? "text-accent-400" : ""} />
                        {!narrow && <span className="flex-1 truncate">{link.label}</span>}
                        {badge > 0 && (
                          narrow ? (
                            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-accent-500" aria-label={`${badge} unread`} />
                          ) : (
                            <span className="min-w-[22px] h-[20px] px-1.5 rounded-full bg-accent-500 text-[11px] font-bold text-primary-950 flex items-center justify-center tabular-nums">
                              {badge}
                            </span>
                          )
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>

        {/* Profile + logout */}
        <div className={`shrink-0 border-t border-white/10 ${narrow ? "p-2" : "p-3"}`}>
          {!narrow && (
            <div className="flex items-center gap-3 px-3 py-2.5 mb-1 rounded-xl bg-white/5">
              <span className="w-9 h-9 rounded-full bg-gradient-to-br from-accent-500 to-primary-500 text-white font-heading font-bold text-sm flex items-center justify-center shrink-0">A</span>
              <span className="min-w-0">
                <span className="block text-sm font-semibold text-white leading-tight">Administrator</span>
                <span className="block text-[11px] text-white/50">Signed in</span>
              </span>
            </div>
          )}
          <button
            onClick={adminLogout}
            title={narrow ? "Logout" : undefined}
            className={`flex items-center gap-3 w-full rounded-xl text-sm font-medium text-red-300 hover:bg-red-500/10 hover:text-red-200 transition-colors cursor-pointer ${narrow ? "justify-center h-11" : "px-3 py-2.5"}`}
          >
            <LogOut size={18} />
            {!narrow && <span>Logout</span>}
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="flex h-screen overflow-hidden bg-secondary-50">
      {/* Desktop sidebar */}
      <aside className={`hidden lg:block shrink-0 bg-primary-950 transition-[width] duration-300 ${collapsed ? "w-[76px]" : "w-[264px]"}`}>
        {sidebar(false)}
      </aside>

      {/* Mobile drawer */}
      <div className={`lg:hidden fixed inset-0 z-50 ${mobileOpen ? "" : "pointer-events-none"}`} aria-hidden={!mobileOpen}>
        <div
          className={`absolute inset-0 bg-primary-950/60 transition-opacity ${mobileOpen ? "opacity-100" : "opacity-0"}`}
          onClick={() => setMobileOpen(false)}
        />
        <aside className={`absolute inset-y-0 left-0 w-[272px] bg-primary-950 shadow-2xl transition-transform duration-300 ${mobileOpen ? "translate-x-0" : "-translate-x-full"}`}>
          {sidebar(true)}
        </aside>
      </div>

      {/* Main column */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-[72px] shrink-0 bg-white border-b border-secondary-200 px-4 sm:px-6 flex items-center gap-3">
          <button
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            className="lg:hidden p-2 -ml-1 rounded-lg text-primary-800 hover:bg-secondary-100 cursor-pointer"
          >
            <Menu size={20} />
          </button>
          <button
            onClick={() => setCollapsed((c) => !c)}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            className="hidden lg:inline-flex p-2 -ml-2 rounded-lg text-secondary-500 hover:text-primary-800 hover:bg-secondary-100 cursor-pointer"
          >
            {collapsed ? <PanelLeftOpen size={19} /> : <PanelLeftClose size={19} />}
          </button>

          <div className="min-w-0">
            <p className="flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-accent-700">
              {section}
              {parent && (
                <>
                  <ChevronRight size={11} className="text-secondary-400" />
                  <Link href={parent.href} className="hover:underline">{parent.label}</Link>
                </>
              )}
            </p>
            <p className="font-heading font-bold text-lg text-primary-800 leading-tight truncate">{title}</p>
          </div>

          <div className="ml-auto flex items-center gap-2">
            <Link
              href={counts?.unreadPickups && !counts?.unreadContacts ? "/admin/pickups" : "/admin/contacts"}
              aria-label={unread ? `${unread} unread enquiries` : "No unread enquiries"}
              className="relative p-2.5 rounded-full text-primary-800 hover:bg-secondary-100 transition-colors"
            >
              <Bell size={19} />
              {unread > 0 && (
                <span className="absolute top-1 right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-accent-600 text-white text-[10px] font-bold flex items-center justify-center ring-2 ring-white tabular-nums">
                  {unread > 99 ? "99+" : unread}
                </span>
              )}
            </Link>
            <Link
              href="/"
              target="_blank"
              className="hidden sm:inline-flex items-center gap-2 rounded-full border border-primary-200 px-4 py-2 text-sm font-semibold text-primary-800 hover:border-accent-500 hover:text-accent-700 transition-colors"
            >
              View Website <ExternalLink size={14} />
            </Link>
            <span className="hidden md:flex w-9 h-9 rounded-full bg-gradient-to-br from-accent-500 to-primary-500 text-white font-heading font-bold text-sm items-center justify-center" aria-hidden="true">
              A
            </span>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto">
          <div className="max-w-[1400px] mx-auto p-4 sm:p-6 lg:p-8">{children}</div>
        </main>
      </div>
    </div>
  );
}
