import { NextResponse } from "next/server";
import { withAuth } from "@/lib/auth";
import { readData } from "@/lib/db";

const byNewest = (a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0);

/** Last six calendar months, oldest first, with enquiry and pickup counts. */
function monthlyActivity(contacts, pickups) {
  const now = new Date();
  const months = [];
  for (let i = 5; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    months.push({
      key: `${d.getFullYear()}-${d.getMonth()}`,
      label: d.toLocaleDateString("en-IN", { month: "short" }),
      year: d.getFullYear(),
      contacts: 0,
      pickups: 0,
    });
  }
  const bump = (list, field) => {
    for (const item of list) {
      if (!item.createdAt) continue;
      const d = new Date(item.createdAt);
      const m = months.find((x) => x.key === `${d.getFullYear()}-${d.getMonth()}`);
      if (m) m[field] += 1;
    }
  };
  bump(contacts, "contacts");
  bump(pickups, "pickups");
  return months.map(({ key, ...rest }) => rest);
}

export const GET = withAuth(async () => {
  const blogs = readData("blogs");
  const gallery = readData("gallery");
  const careers = readData("careers");
  const applications = readData("applications");
  const contacts = readData("contacts");
  const pickups = readData("pickups");

  const unreadContacts = contacts.filter((c) => !c.isRead).length;
  const unreadPickups = pickups.filter((p) => !p.isRead).length;

  const weekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
  const thisWeek = (list) => list.filter((x) => x.createdAt && new Date(x.createdAt).getTime() >= weekAgo).length;

  return NextResponse.json({
    blogs: blogs.length,
    publishedBlogs: blogs.filter((b) => b.isPublished).length,
    draftBlogs: blogs.filter((b) => !b.isPublished).length,
    gallery: gallery.length,
    careers: careers.filter((c) => c.isActive).length,
    totalCareers: careers.length,
    applications: applications.length,
    contacts: contacts.length,
    pickups: pickups.length,
    unreadContacts,
    unreadPickups,
    totalUnread: unreadContacts + unreadPickups,
    newThisWeek: {
      contacts: thisWeek(contacts),
      pickups: thisWeek(pickups),
      applications: thisWeek(applications),
    },
    activity: monthlyActivity(contacts, pickups),
    recentContacts: [...contacts].sort(byNewest).slice(0, 5).map((c) => ({
      id: c.id, name: c.name, company: c.company, email: c.email, service: c.service, isRead: !!c.isRead, createdAt: c.createdAt,
    })),
    recentPickups: [...pickups].sort(byNewest).slice(0, 5).map((p) => ({
      id: p.id, name: p.name, organization: p.organization, city: p.city, materialType: p.materialType,
      preferredDate: p.preferredDate, isRead: !!p.isRead, createdAt: p.createdAt,
    })),
    recentApplications: [...applications].sort(byNewest).slice(0, 4).map((a) => ({
      id: a.id, name: a.name, position: a.position || a.jobTitle || a.careerTitle, createdAt: a.createdAt,
    })),
    recentBlogs: [...blogs].sort(byNewest).slice(0, 4).map((b) => ({
      id: b.id, slug: b.slug, title: b.title, category: b.category, isPublished: !!b.isPublished, createdAt: b.createdAt,
    })),
  });
});
