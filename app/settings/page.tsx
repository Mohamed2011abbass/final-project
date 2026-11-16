"use client";

import { useEffect, useState } from "react";
import { Check, Moon, Sun } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { useTheme } from "@/components/theme-provider";
import { useWorkspace } from "@/components/workspace-provider";
import { Avatar, Badge, Button, Card, PageHeading } from "@/components/ui";

type NotificationPreferences = { email: boolean; updates: boolean; weekly: boolean };
const DEFAULT_NOTIFICATIONS: NotificationPreferences = { email: true, updates: true, weekly: false };

export default function SettingsPage() {
  const [saved, setSaved] = useState(false);
  const [notifications, setNotifications] = useState(DEFAULT_NOTIFICATIONS);
  const { dark, toggleTheme } = useTheme();
  const { user } = useWorkspace();
  const initials = user?.name.split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase() ?? "DU";

  useEffect(() => {
    const stored = localStorage.getItem("nexus-notifications");
    if (!stored) return;
    try {
      const parsed: unknown = JSON.parse(stored);
      if (parsed && typeof parsed === "object" && ["email", "updates", "weekly"].every((key) => typeof (parsed as Record<string, unknown>)[key] === "boolean")) {
        setNotifications(parsed as NotificationPreferences);
      } else {
        console.error("Saved notification preferences are invalid.");
      }
    } catch (error) {
      console.error("Unable to load notification preferences.", error);
    }
  }, []);

  const toggleNotification = (key: keyof NotificationPreferences) => {
    setNotifications((value) => ({ ...value, [key]: !value[key] }));
    setSaved(false);
  };
  const saveChanges = () => {
    localStorage.setItem("nexus-notifications", JSON.stringify(notifications));
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2400);
  };

  return <AppShell><PageHeading eyebrow="PREFERENCES" title="Settings" description="Manage your notifications and appearance." />
    <div className="settings-layout"><nav className="settings-tabs"><a href="#profile">Profile</a><a href="#notifications">Notifications</a><a href="#appearance">Appearance</a></nav><div>
      <Card className="settings-card" id="profile"><h2>Profile</h2><p>Your account information for this demo workspace.</p><div className="detail-profile"><Avatar initials={initials} color="lavender" size="large" /><div><h2>{user?.name ?? "Demo user"}</h2><p>{user?.email ?? "No email available"}</p></div></div><div className="detail-info-grid"><div className="detail-info"><label>Full name</label><strong>{user?.name ?? "Demo user"}</strong></div><div className="detail-info"><label>Email address</label><strong>{user?.email ?? "No email available"}</strong></div><div className="detail-info"><label>Workspace role</label><strong><Badge tone={user?.role ?? "neutral"}>{user?.role === "manager" ? "Manager" : user?.role === "employee" ? "Employee" : "Unknown"}</Badge></strong></div></div></Card>
      <Card className="settings-card" id="notifications"><h2>Notifications</h2><p>Choose which updates you’d like to receive.</p>{([{ key: "email", title: "Email notifications", desc: "Receive updates about your customers and deals." }, { key: "updates", title: "Product updates", desc: "New features, improvements, and announcements." }, { key: "weekly", title: "Weekly summary", desc: "A roundup of your team’s activity every Monday." }] as const).map(({ key, title, desc }) => <div className="toggle-row" key={key}><div><strong>{title}</strong><p>{desc}</p></div><button type="button" className={`toggle ${notifications[key] ? "toggle-on" : ""}`} role="switch" aria-checked={notifications[key]} aria-label={title} onClick={() => toggleNotification(key)}><span /></button></div>)}</Card>
      <Card className="settings-card" id="appearance"><h2>Appearance</h2><p>Customize how Nexus looks on your device.</p><div className="toggle-row"><div><strong>Dark mode</strong><p>Switch between light and dark themes.</p></div><button type="button" className={`toggle ${dark ? "toggle-on" : ""}`} role="switch" aria-checked={dark} aria-label="Dark mode" onClick={toggleTheme}><span /></button></div><div className="theme-options"><Button type="button" variant={!dark ? "secondary" : "ghost"} onClick={() => { if (dark) toggleTheme(); }}><Sun size={15} /> Light</Button><Button type="button" variant={dark ? "secondary" : "ghost"} onClick={() => { if (!dark) toggleTheme(); }}><Moon size={15} /> Dark</Button></div></Card>
      <div className="settings-save"><Button onClick={saveChanges}>{saved && <Check size={15} />}{saved ? "Changes saved" : "Save preferences"}</Button></div>
    </div></div>
  </AppShell>;
}
