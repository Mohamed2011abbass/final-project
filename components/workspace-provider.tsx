"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { tasks as initialTasks, type Task } from "@/data/mock-data";

export type UserRole = "manager" | "employee";
export type WorkspaceUser = { role: UserRole; name: string; email: string };

type WorkspaceValue = {
  user: WorkspaceUser | null;
  ready: boolean;
  tasks: Task[];
  login: (user: WorkspaceUser, remember: boolean) => void;
  logout: () => void;
  addTask: (task: Task) => void;
  toggleTask: (id: string) => void;
};

const WorkspaceContext = createContext<WorkspaceValue | null>(null);
const SESSION_KEY = "nexus-session";
const TASKS_KEY = "nexus-tasks";

function isWorkspaceUser(value: unknown): value is WorkspaceUser {
  if (!value || typeof value !== "object") return false;
  const user = value as Record<string, unknown>;
  return (user.role === "manager" || user.role === "employee")
    && typeof user.name === "string"
    && typeof user.email === "string";
}

function isTaskList(value: unknown): value is Task[] {
  return Array.isArray(value) && value.every((task) =>
    task && typeof task.id === "string"
    && typeof task.title === "string"
    && typeof task.company === "string"
    && typeof task.date === "string"
    && (task.priority === "High" || task.priority === "Medium" || task.priority === "Low")
    && typeof task.done === "boolean"
    && (task.assignedRole === "manager" || task.assignedRole === "employee"),
  );
}

export function WorkspaceProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<WorkspaceUser | null>(null);
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const storedSession = localStorage.getItem(SESSION_KEY) ?? sessionStorage.getItem(SESSION_KEY);
    if (storedSession) {
      try {
        const parsed: unknown = JSON.parse(storedSession);
        if (isWorkspaceUser(parsed)) setUser(parsed);
        else console.error("Saved workspace session is invalid.");
      } catch (error) {
        console.error("Unable to load saved workspace session.", error);
      }
    }

    const storedTasks = localStorage.getItem(TASKS_KEY);
    if (storedTasks) {
      try {
        const parsed: unknown = JSON.parse(storedTasks);
        if (isTaskList(parsed)) setTasks(parsed);
        else console.error("Saved tasks must be a valid task list.");
      } catch (error) {
        console.error("Unable to load saved tasks.", error);
      }
    }
    setReady(true);
  }, []);

  const login = useCallback((nextUser: WorkspaceUser, remember: boolean) => {
    localStorage.removeItem(SESSION_KEY);
    sessionStorage.removeItem(SESSION_KEY);
    (remember ? localStorage : sessionStorage).setItem(SESSION_KEY, JSON.stringify(nextUser));
    setUser(nextUser);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(SESSION_KEY);
    sessionStorage.removeItem(SESSION_KEY);
    setUser(null);
  }, []);

  const addTask = useCallback((task: Task) => {
    setTasks((current) => {
      const updated = [task, ...current];
      localStorage.setItem(TASKS_KEY, JSON.stringify(updated));
      return updated;
    });
  }, []);

  const toggleTask = useCallback((id: string) => {
    setTasks((current) => {
      const updated = current.map((task) => task.id === id ? { ...task, done: !task.done } : task);
      localStorage.setItem(TASKS_KEY, JSON.stringify(updated));
      return updated;
    });
  }, []);

  return <WorkspaceContext.Provider value={{ user, ready, tasks, login, logout, addTask, toggleTask }}>{children}</WorkspaceContext.Provider>;
}

export function useWorkspace() {
  const context = useContext(WorkspaceContext);
  if (!context) throw new Error("useWorkspace must be used within a WorkspaceProvider.");
  return context;
}
