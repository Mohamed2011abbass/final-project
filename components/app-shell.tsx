"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { Bell, ChevronDown, Command, LayoutDashboard, LogOut, Menu, Moon, Search, Settings, Sun, Users, Zap, CheckSquare, KanbanSquare } from "lucide-react";
import { useTheme } from "@/components/theme-provider";
import { Modal } from "@/components/ui";
import { customers } from "@/data/mock-data";
import { useWorkspace } from "@/components/workspace-provider";

const managerNavItems = [
  { label: "Overview", href: "/", icon: LayoutDashboard },
  { label: "Customers", href: "/customers", icon: Users },
  { label: "Deals", href: "/deals", icon: KanbanSquare },
  { label: "Tasks", href: "/tasks", icon: CheckSquare },
];

const employeeNavItems = [
  { label: "Overview", href: "/", icon: LayoutDashboard },
  { label: "My tasks", href: "/tasks", icon: CheckSquare },
];

const managerCommandPages = [
  { label: "Overview", detail: "Dashboard and business summary", href: "/", icon: LayoutDashboard },
  { label: "Customers", detail: "Browse all customers", href: "/customers", icon: Users },
  { label: "Deals", detail: "View your sales pipeline", href: "/deals", icon: KanbanSquare },
  { label: "Tasks", detail: "Manage your to-do list", href: "/tasks", icon: CheckSquare },
  { label: "Settings", detail: "Manage notifications and appearance", href: "/settings", icon: Settings },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [paletteQuery, setPaletteQuery] = useState("");
  const [dialog, setDialog] = useState<"workspace" | "upgrade" | "notifications" | null>(null);
  const [profileMenu, setProfileMenu] = useState<"sidebar" | "topbar" | null>(null);
  const { dark, toggleTheme } = useTheme();
  const { user, ready, logout, tasks } = useWorkspace();
  const isManager = user?.role === "manager";
  const navItems = isManager ? managerNavItems : employeeNavItems;
  const commandPages = [...managerCommandPages.filter((item) => isManager || !["Customers", "Deals"].includes(item.label)), ...(isManager ? customers.map((customer) => ({ label: customer.name, detail: customer.company, href: `/customers/${customer.id}`, icon: Users })) : [])];
  const paletteResults = useMemo(() => commandPages.filter((item) => `${item.label} ${item.detail}`.toLowerCase().includes(paletteQuery.toLowerCase())), [commandPages, paletteQuery]);

  useEffect(() => {
    if (ready && !user) router.replace("/login");
    if (ready && user?.role === "employee" && (pathname.startsWith("/customers") || pathname.startsWith("/deals"))) router.replace("/tasks");
  }, [ready, user, pathname, router]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPaletteOpen(true);
      }
      if (event.key === "Escape") setPaletteOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  if (!ready || !user) return null;

  const initials = user.name.split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase();
  const signOut = () => {
    logout();
    router.replace("/login");
  };

  return <div className="app-layout">
    {mobileOpen && <button className="mobile-scrim" aria-label="Close navigation" onClick={() => setMobileOpen(false)} />}
    <aside className={`sidebar ${mobileOpen ? "sidebar-open" : ""}`}>
      <Link href="/" className="brand" onClick={() => setMobileOpen(false)}><span className="brand-mark"><Zap size={19} fill="currentColor" /></span><span>Nexus<span className="brand-light">CRM</span></span></Link>
      <button className="workspace-picker" onClick={() => setDialog("workspace")}><span className="workspace-mark">N</span><span className="workspace-text"><strong>Nexus Studio</strong><small>{isManager ? "Manager workspace" : "Employee workspace"}</small></span><ChevronDown size={15} /></button>
      <div className="nav-label">WORKSPACE</div>
      <nav className="primary-nav">{navItems.map((item) => {
        const { label, href, icon: Icon } = item;
        const count = href === "/tasks" && isManager ? String(tasks.filter((task) => !task.done).length) : undefined;
        const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
        return <Link key={href} href={href} onClick={() => setMobileOpen(false)} className={`nav-link ${active ? "nav-active" : ""}`}><Icon size={18} strokeWidth={1.8} /><span>{label}</span>{count && <span className="nav-count">{count}</span>}</Link>;
      })}</nav>
      <div className="nav-label nav-label-bottom">PREFERENCES</div>
      <nav className="primary-nav"><Link href="/settings" onClick={() => setMobileOpen(false)} className={`nav-link ${pathname === "/settings" ? "nav-active" : ""}`}><Settings size={18} strokeWidth={1.8} /><span>Settings</span></Link></nav>
      <div className="sidebar-spacer" />
      {isManager && <div className="upgrade-card"><div className="upgrade-icon"><Zap size={16} /></div><strong>Make room to grow</strong><p>Upgrade your plan to unlock more possibilities.</p><button onClick={() => setDialog("upgrade")}>Explore plans <span>→</span></button></div>}
      <div className="sidebar-profile"><span className="profile-avatar">{initials}</span><span className="profile-copy"><strong>{user.name}</strong><small>{user.email}</small></span><button className="profile-more" aria-label="Profile options" aria-expanded={profileMenu === "sidebar"} onClick={() => setProfileMenu((current) => current === "sidebar" ? null : "sidebar")}><ChevronDown size={16} /></button>{profileMenu === "sidebar" && <div className="profile-menu"><strong>{isManager ? "Manager" : "Employee"}</strong><button onClick={() => { setProfileMenu(null); router.push("/settings"); }}>Preferences</button><button onClick={signOut}><LogOut size={14} />Sign out</button></div>}</div>
    </aside>
    <main className="main-area">
      <header className="topbar"><div className="topbar-left"><button className="mobile-menu" aria-label="Open navigation" onClick={() => setMobileOpen(true)}><Menu size={20} /></button><div className="breadcrumbs"><span>Workspace</span><span className="crumb-slash">/</span><strong>{pathname === "/" ? "Overview" : pathname.split("/").filter(Boolean).at(-1)?.replace(/^\w/, (letter) => letter.toUpperCase())}</strong></div></div>
        <div className="topbar-actions"><button className="global-search" onClick={() => setPaletteOpen(true)} aria-label="Search workspace"><Search size={16} /><span>Search anything...</span><kbd><Command size={11} /> K</kbd></button><button className="top-icon theme-switch" onClick={toggleTheme} aria-label={`Switch to ${dark ? "light" : "dark"} mode`}>{dark ? <Sun size={18} /> : <Moon size={18} />}</button><button className="top-icon notification-button" aria-label="Notifications" onClick={() => setDialog("notifications")}><Bell size={18} /><i /></button><span className="top-divider" /><button className="top-user" aria-label="Open account menu" aria-expanded={profileMenu === "topbar"} onClick={() => setProfileMenu((current) => current === "topbar" ? null : "topbar")}><span className="profile-avatar profile-avatar-small">{initials}</span><ChevronDown size={14} /></button>{profileMenu === "topbar" && <div className="top-profile-menu"><strong>{user.name}</strong><span>{isManager ? "Manager" : "Employee"}</span><button onClick={() => { setProfileMenu(null); router.push("/settings"); }}>Preferences</button><button onClick={signOut}><LogOut size={14} />Sign out</button></div>}</div>
      </header>
      <div className="content-area">{children}</div>
      <footer className="app-footer"><span>© 2024 Nexus CRM</span><span>Made for better relationships <span className="footer-heart">♥</span></span></footer>
    </main>
    <Modal open={paletteOpen} title="Search your workspace" description="Jump to a page or find a customer." onClose={() => setPaletteOpen(false)}><label className="search-field palette-search"><Search size={16} /><input autoFocus aria-label="Search pages and customers" placeholder="Type to search..." value={paletteQuery} onChange={(event) => setPaletteQuery(event.target.value)} /></label><div className="palette-results">{paletteResults.map(({ label, detail, href, icon: Icon }) => <Link className="palette-result" href={href} key={href} onClick={() => { setPaletteOpen(false); setPaletteQuery(""); }}><Icon size={16} /><span><strong>{label}</strong><small>{detail}</small></span><kbd>↵</kbd></Link>)}{paletteResults.length === 0 && <div className="palette-empty">No matching pages or customers.</div>}</div></Modal>
    <Modal open={dialog !== null} title={dialog === "workspace" ? "Nexus Studio workspace" : dialog === "upgrade" ? "Plans are not connected" : "Notifications"} description={dialog === "workspace" ? `You are signed in as ${user.name} (${isManager ? "manager" : "employee"}).` : dialog === "upgrade" ? "This demo workspace does not have billing enabled." : "Recent workspace activity"} onClose={() => setDialog(null)}>
      {dialog === "notifications" && <div className="notice-list"><p><strong>Task updates</strong><span>{isManager ? "Your team has tasks due today." : "Check your assigned tasks for upcoming due dates."}</span></p><p><strong>Workspace activity</strong><span>Customer and deal updates appear in the manager workspace.</span></p></div>}
      {dialog === "workspace" && <button className="button button-secondary" onClick={signOut}><LogOut size={15} />Sign out</button>}
    </Modal>
  </div>;
}
