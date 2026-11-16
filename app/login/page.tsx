"use client";

import Link from "next/link";
import { useState } from "react";
import { Zap } from "lucide-react";
import { useRouter } from "next/navigation";
import { Avatar, Input } from "@/components/ui";
import { useWorkspace, type UserRole } from "@/components/workspace-provider";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useWorkspace();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<UserRole>("manager");
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [remember, setRemember] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Enter a valid email address.");
      return;
    }
    if (password.length < 8) {
      setError("Your password must be at least 8 characters.");
      return;
    }
    const name = role === "manager"
      ? "James Davis"
      : email.split("@")[0].replace(/[._-]+/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase()) || "Alex Morgan";
    login({ role, name, email: email.trim() }, remember);
    setError("");
    router.push(role === "employee" ? "/tasks" : "/");
  };

  return <main className="login-layout">
    <section className="login-brand-panel">
      <Link href="/" className="brand"><span className="brand-mark"><Zap size={19} fill="currentColor" /></span><span>Nexus<span className="brand-light">CRM</span></span></Link>
      <div className="login-quote"><div className="login-quote-mark">“</div><blockquote>Great relationships aren’t built in a day. They’re built with the right tools.</blockquote><div className="avatar-name"><Avatar initials="SL" color="blue" /><div><strong>Sarah Lin</strong><span>Founder, Sisyphus Ventures</span></div></div></div>
      <div className="login-decoration" /><span style={{ fontSize: 10, color: "#a5a1b6" }}>© 2024 Nexus CRM. All rights reserved.</span>
    </section>
    <section className="login-form-panel">
      <form className="login-form" onSubmit={submit} noValidate>
        <span className="eyebrow">WELCOME BACK</span><h1>Sign in to your account</h1><p>Choose your workspace role, then enter your details.</p>
        <div className="role-picker" aria-label="Choose account type">
          {(["manager", "employee"] as const).map((value) => <button key={value} type="button" className={`role-option ${role === value ? "role-option-active" : ""}`} aria-pressed={role === value} onClick={() => { setRole(value); setError(""); }}>
            <strong>{value === "manager" ? "Manager" : "Employee"}</strong><span>{value === "manager" ? "Full workspace access" : "Your assigned tasks"}</span>
          </button>)}
        </div>
        <div className="settings-field"><label htmlFor="login-email">Email address</label><Input id="login-email" type="email" autoComplete="email" placeholder="you@company.com" value={email} onChange={(event) => setEmail(event.target.value)} /></div>
        <div className="settings-field"><label htmlFor="login-password">Password <button type="button" onClick={() => setShowPassword((value) => !value)} style={{ float: "right", color: "#6e5ce6", border: 0, background: "none", fontSize: 10 }}>{showPassword ? "Hide" : "Show"}</button></label><Input id="login-password" type={showPassword ? "text" : "password"} autoComplete="current-password" placeholder="Enter your password" value={password} onChange={(event) => setPassword(event.target.value)} /></div>
        {error && <div className="login-error" role="alert">{error}</div>}
        {info && <div className="login-info" role="status">{info}</div>}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 10, margin: "0 0 16px" }}>
          <label style={{ display: "flex", alignItems: "center", gap: 6, color: "#858397" }}><input type="checkbox" checked={remember} onChange={(event) => setRemember(event.target.checked)} /> Remember me</label>
          <button type="button" className="login-inline-action" onClick={() => setInfo("Password recovery is not available in this demo workspace.")}>Forgot password?</button>
        </div>
        <button className="button button-primary" type="submit">Sign in as {role}</button>
        <div className="login-form-footer">Don’t have an account? <button type="button" className="login-inline-action" onClick={() => setInfo("Demo access is ready: choose a role and sign in with any valid email and an 8-character password.")}>Create an account</button></div>
      </form>
      <div className="login-bottom">Demo workspace · No real account is created</div>
    </section>
  </main>;
}
