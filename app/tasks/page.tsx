"use client";

import { useMemo, useState } from "react";
import { CalendarDays, Plus } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { Badge, Button, Card, Dropdown, EmptyState, Input, Modal, PageHeading } from "@/components/ui";
import { useWorkspace } from "@/components/workspace-provider";
import type { Task } from "@/data/mock-data";

export default function TasksPage() {
  const { user, tasks, addTask, toggleTask } = useWorkspace();
  const [filter, setFilter] = useState("All tasks");
  const [query, setQuery] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ title: "", company: "", date: "", priority: "Medium" as Task["priority"], assignedRole: "employee" as Task["assignedRole"] });
  const isManager = user?.role === "manager";
  const visibleTasks = useMemo(() => tasks.filter((task) => isManager || task.assignedRole === "employee"), [tasks, isManager]);
  const filtered = useMemo(() => visibleTasks.filter((task) => (filter === "All tasks" || (filter === "Completed" ? task.done : !task.done)) && `${task.title} ${task.company}`.toLowerCase().includes(query.toLowerCase())), [visibleTasks, filter, query]);
  const createTask = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const task: Task = {
      id: `task-${Date.now()}`,
      title: form.title.trim(),
      company: form.company.trim() || "Internal",
      date: new Date(`${form.date}T00:00:00`).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
      priority: form.priority,
      done: false,
      assignedRole: isManager ? form.assignedRole : "employee",
    };
    addTask(task);
    setForm({ title: "", company: "", date: "", priority: "Medium", assignedRole: "employee" });
    setFilter("All tasks");
    setQuery("");
    setModalOpen(false);
  };

  return <AppShell><PageHeading eyebrow={isManager ? "WORKSPACE" : "EMPLOYEE WORKSPACE"} title={isManager ? "Tasks" : "My tasks"} description={isManager ? "Keep your day focused and your deals moving forward." : "Your assigned tasks and progress."} action={<Button onClick={() => setModalOpen(true)}><Plus size={15} />Create task</Button>} />
    <div className="toolbar"><div className="toolbar-left"><label className="search-field"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></svg><input aria-label="Search tasks" placeholder="Search tasks..." value={query} onChange={(event) => setQuery(event.target.value)} /></label><Dropdown value={filter} onChange={setFilter} label="Filter tasks" options={[{ value: "All tasks", label: "All tasks" }, { value: "To do", label: "To do" }, { value: "Completed", label: "Completed" }]} /></div><span className="list-count">{visibleTasks.filter((item) => !item.done).length} remaining</span></div>
    <Card className="table-card"><div className="table-heading" style={{ padding: "17px 18px 13px" }}><h2 style={{ fontFamily: "Manrope", fontSize: 13, margin: 0 }}>{isManager ? "Task list" : "Tasks assigned to you"}</h2><span className="list-count">{filtered.length}</span></div><div className="task-list">{filtered.map((task) => <div className="task-row" key={task.id}><button className={`task-check ${task.done ? "task-checked" : ""}`} aria-label={`${task.done ? "Mark incomplete" : "Complete"} ${task.title}`} onClick={() => toggleTask(task.id)}>{task.done && "✓"}</button><div className="task-preview-main"><strong className={task.done ? "task-done" : ""}>{task.title}</strong><span>{task.company}</span></div><div className="task-meta"><Badge tone={task.priority}>{task.priority} priority</Badge><Badge tone={task.done ? "Active" : "Proposal"}>{task.done ? "Completed" : "To do"}</Badge><span className="task-due"><CalendarDays size={13} />{task.date}</span></div></div>)}{filtered.length === 0 && <EmptyState title="No tasks found" detail={isManager ? "Try a different search or filter." : "There are no employee tasks matching this search."} />}</div></Card>
    <Modal open={modalOpen} title="Create a task" description={`This task will be assigned to ${isManager ? "the selected role" : "the employee role"}.`} onClose={() => setModalOpen(false)}><form onSubmit={createTask}><div className="settings-field"><label htmlFor="task-title">Task</label><Input id="task-title" required autoFocus value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} /></div><div className="settings-field"><label htmlFor="task-company">Customer or project</label><Input id="task-company" placeholder="Internal" value={form.company} onChange={(event) => setForm({ ...form, company: event.target.value })} /></div><div className="settings-field"><label htmlFor="task-date">Due date</label><Input id="task-date" type="date" required value={form.date} onChange={(event) => setForm({ ...form, date: event.target.value })} /></div><div className="settings-field"><label htmlFor="task-priority">Priority</label><select id="task-priority" value={form.priority} onChange={(event) => setForm({ ...form, priority: event.target.value as Task["priority"] })}><option>High</option><option>Medium</option><option>Low</option></select></div>{isManager && <div className="settings-field"><label htmlFor="task-assignee">Assigned role</label><select id="task-assignee" value={form.assignedRole} onChange={(event) => setForm({ ...form, assignedRole: event.target.value as Task["assignedRole"] })}><option value="employee">Employee</option><option value="manager">Manager</option></select></div>}<div className="modal-actions"><Button type="button" variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Button><Button type="submit"><Plus size={14} />Create task</Button></div></form></Modal>
  </AppShell>;
}
