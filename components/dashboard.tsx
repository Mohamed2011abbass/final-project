"use client";

import { useMemo, useState } from "react";
import { ArrowDownRight, ArrowUpRight, CalendarDays, CheckSquare, Clock3, Plus, TrendingUp, Users, WalletCards } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AppShell } from "@/components/app-shell";
import { useWorkspace } from "@/components/workspace-provider";
import { AvatarName, Badge, Button, Card, CardTitle, Modal, PageHeading, ViewAllLink } from "@/components/ui";
import { activities } from "@/data/mock-data";

const metrics = [
  { label: "Total customers", value: "2,420", change: "12.8%", note: "vs. last month", icon: Users, up: true, color: "metric-purple" },
  { label: "Active deals", value: "184", change: "8.2%", note: "vs. last month", icon: WalletCards, up: true, color: "metric-blue" },
  { label: "Total revenue", value: "$48,290", change: "4.6%", note: "vs. last month", icon: TrendingUp, up: true, color: "metric-green" },
];
const chartValues = [36, 48, 41, 64, 52, 70, 58, 76, 61, 85, 69, 93];
const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function Dashboard() {
  const router = useRouter();
  const { user, tasks, toggleTask } = useWorkspace();
  const [addMenuOpen, setAddMenuOpen] = useState(false);
  const [dateRange, setDateRange] = useState("Last 30 days");
  const [chartRange, setChartRange] = useState("This year");
  const isManager = user?.role === "manager";
  const myTasks = useMemo(() => tasks.filter((task) => isManager || task.assignedRole === "employee"), [tasks, isManager]);
  const openTasks = myTasks.filter((task) => !task.done);

  if (!isManager) return <AppShell><div className="dashboard-page employee-dashboard">
    <PageHeading eyebrow="EMPLOYEE WORKSPACE" title={`Welcome, ${user?.name ?? "Employee"}`} description="Your work at a glance. You can only see tasks assigned to employees." action={<Button onClick={() => router.push("/tasks")}><CheckSquare size={15} />Open my tasks</Button>} />
    <div className="metrics-grid"><Card className="metric-card"><div className="metric-icon metric-orange"><CheckSquare size={18} /></div><span className="metric-label">My open tasks</span><div className="metric-value">{openTasks.length}</div><div className="metric-bottom"><span>Assigned to your role</span></div></Card><Card className="metric-card"><div className="metric-icon metric-green"><CheckSquare size={18} /></div><span className="metric-label">Completed</span><div className="metric-value">{myTasks.filter((task) => task.done).length}</div><div className="metric-bottom"><span>Keep up the good work</span></div></Card></div>
    <Card><CardTitle title="My upcoming tasks" detail="Only tasks assigned to employees are shown here." action={<ViewAllLink href="/tasks">View all</ViewAllLink>} /><div className="task-preview-list">{myTasks.slice(0, 5).map((task) => <div className="task-preview" key={task.id}><button className={`task-check ${task.done ? "task-checked" : ""}`} aria-label={`${task.done ? "Mark incomplete" : "Complete"} ${task.title}`} onClick={() => toggleTask(task.id)}>{task.done && "✓"}</button><div className="task-preview-main"><strong className={task.done ? "task-done" : ""}>{task.title}</strong><span>{task.company}</span></div><span className="task-preview-date"><Clock3 size={13} />{task.date}</span></div>)}</div></Card>
  </div></AppShell>;

  return <AppShell><div className="dashboard-page">
    <PageHeading eyebrow="MONDAY, NOVEMBER 11, 2024" title={`Good morning, ${user?.name ?? "James"} 👋`} description="Here’s what’s happening with your business today." action={<><label className="dashboard-range"><CalendarDays size={15} /><select aria-label="Dashboard date range" value={dateRange} onChange={(event) => setDateRange(event.target.value)}><option>Last 30 days</option><option>Last 90 days</option><option>This year</option></select></label><Button onClick={() => setAddMenuOpen(true)}><Plus size={16} />Add new</Button></>} />
    <div className="metrics-grid">{metrics.map(({ label, value, change, note, icon: Icon, up, color }) => <Card className="metric-card" key={label}><div className={`metric-icon ${color}`}><Icon size={18} /></div><span className="metric-label">{label}</span><div className="metric-value">{value}</div><div className="metric-bottom"><span className={`change ${up ? "change-up" : "change-down"}`}>{up ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}{change}</span><span>{note}</span></div><div className="metric-sparkline"><span style={{ height: "35%" }} /><span style={{ height: "51%" }} /><span style={{ height: "42%" }} /><span style={{ height: "72%" }} /><span style={{ height: "57%" }} /><span style={{ height: "84%" }} /><span style={{ height: "66%" }} /><span style={{ height: "100%" }} /></div></Card>)}<Card className="metric-card"><div className="metric-icon metric-orange"><CheckSquare size={18} /></div><span className="metric-label">Open tasks</span><div className="metric-value">{tasks.filter((task) => !task.done).length}</div><div className="metric-bottom"><span>{tasks.length} total tasks</span></div></Card></div>
    <div className="dashboard-grid">
      <Card className="sales-card"><CardTitle title="Revenue over time" detail={`Track how your revenue is growing · ${dateRange}`} action={<select className="select-button" aria-label="Chart range" value={chartRange} onChange={(event) => setChartRange(event.target.value)}><option>This year</option><option>Last year</option><option>Last 30 days</option></select>} /><div className="chart-summary"><strong>$48,290</strong><span className="change change-up"><ArrowUpRight size={14} /> 12.8%</span><small>vs. last year</small></div><div className="chart-wrap"><div className="chart-y-labels"><span>$50k</span><span>$40k</span><span>$30k</span><span>$20k</span><span>$10k</span></div><div className="chart-area"><div className="chart-grid-lines"><i /><i /><i /><i /><i /></div><div className="chart-bars">{chartValues.map((value, index) => <div className="chart-column" key={months[index]}><div className={`chart-bar ${index === 10 ? "chart-bar-active" : ""}`} style={{ height: `${value}%` }} />{index % 2 === 0 && <span>{months[index]}</span>}</div>)}</div></div></div><div className="chart-legend"><span><i className="legend-dot legend-current" />Revenue</span><span><i className="legend-dot legend-previous" />Previous year</span></div></Card>
      <Card className="activity-card"><CardTitle title="Recent activity" action={<ViewAllLink href="/customers">See all</ViewAllLink>} /><div className="activity-list">{activities.map((item) => <div className="activity-item" key={item.name}><AvatarName name={item.name} detail={item.target ? `${item.action} ${item.target}` : item.action} initials={item.initials} color={item.color} /><span className="activity-time">{item.time}</span></div>)}</div><Link className="activity-footer" href="/customers">View activity log <span aria-hidden="true">→</span></Link></Card>
    </div>
    <div className="dashboard-grid lower-grid"><Card><CardTitle title="Upcoming tasks" detail="Stay on top of what matters" action={<ViewAllLink href="/tasks" />} /><div className="task-preview-list">{tasks.slice(0, 4).map((task) => <div className="task-preview" key={task.id}><button className={`task-check ${task.done ? "task-checked" : ""}`} aria-label={`${task.done ? "Mark incomplete" : "Complete"} ${task.title}`} onClick={() => toggleTask(task.id)}>{task.done && "✓"}</button><div className="task-preview-main"><strong className={task.done ? "task-done" : ""}>{task.title}</strong><span>{task.company}</span></div><span className="task-preview-date"><Clock3 size={13} />{task.date}</span></div>)}</div></Card>
      <Card><CardTitle title="Deals pipeline" detail="Your deals at a glance" action={<ViewAllLink href="/deals" />} /><div className="pipeline-summary">{[["Lead", "24", "pipeline-purple"], ["In progress", "18", "pipeline-blue"], ["Won", "12", "pipeline-green"]].map(([label, value, color]) => <div className="pipeline-row" key={label}><div><span className={`pipeline-dot ${color}`} />{label}</div><strong>{value}</strong></div>)}</div><div className="pipeline-progress"><span style={{ width: "45%" }} /><span style={{ width: "30%" }} /><span style={{ width: "25%" }} /></div><div className="pipeline-foot"><span>54 total deals</span><Badge tone="active">+8 this month</Badge></div></Card></div>
    <div className="dashboard-bottom-note"><span className="note-icon"><TrendingUp size={16} /></span><span><strong>You’re on a roll!</strong> Your team closed 8 deals this week. Keep up the great work.</span><Link href="/deals">See your deals <span aria-hidden="true">→</span></Link></div>
  </div>
  <Modal open={addMenuOpen} title="Add to your workspace" description="Choose what you want to create." onClose={() => setAddMenuOpen(false)}><div className="quick-actions"><Button variant="secondary" onClick={() => router.push("/customers")}>Add customer</Button><Button variant="secondary" onClick={() => router.push("/deals")}>Add deal</Button><Button variant="secondary" onClick={() => router.push("/tasks")}>Create task</Button></div></Modal>
  </AppShell>;
}
