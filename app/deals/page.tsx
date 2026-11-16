"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowDownWideNarrow, Plus } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { Avatar, Button, Card, Input, Modal, PageHeading } from "@/components/ui";
import { deals as initialDeals, type Deal } from "@/data/mock-data";

const stages: Deal["stage"][] = ["Lead", "Contacted", "Proposal", "Negotiation", "Won", "Lost"];
const stageColors: Record<Deal["stage"], string> = { Lead: "#8976ed", Contacted: "#6094e8", Proposal: "#ad79dc", Negotiation: "#e4a74d", Won: "#53ad84", Lost: "#dd7777" };

function isDealList(value: unknown): value is Deal[] {
  return Array.isArray(value) && value.every((deal) =>
    deal && typeof deal.id === "string"
    && typeof deal.name === "string"
    && typeof deal.company === "string"
    && typeof deal.value === "number"
    && stages.includes(deal.stage)
    && typeof deal.closeDate === "string"
    && typeof deal.initials === "string"
    && typeof deal.color === "string",
  );
}

export default function DealsPage() {
  const [query, setQuery] = useState("");
  const [records, setRecords] = useState(initialDeals);
  const [sortAscending, setSortAscending] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [formStage, setFormStage] = useState<Deal["stage"]>("Lead");
  const [form, setForm] = useState({ name: "", company: "", value: "", closeDate: "" });
  useEffect(() => {
    const stored = localStorage.getItem("nexus-deals");
    if (!stored) return;
    try {
      const parsed: unknown = JSON.parse(stored);
      if (isDealList(parsed)) {
        setRecords(parsed);
      } else {
        console.error("Saved deals must be a valid deal list.");
      }
    } catch (error) {
      console.error("Unable to load saved deals.", error);
    }
  }, []);
  const visibleDeals = useMemo(() => records.filter((deal) => `${deal.name} ${deal.company}`.toLowerCase().includes(query.toLowerCase())).sort((a, b) => sortAscending ? a.value - b.value : b.value - a.value), [records, query, sortAscending]);
  const total = visibleDeals.reduce((sum, deal) => sum + deal.value, 0);
  const openNewDeal = (stage: Deal["stage"] = "Lead") => {
    setFormStage(stage);
    setModalOpen(true);
  };
  const createDeal = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const deal: Deal = {
      id: `D-${Date.now()}`,
      name: form.name.trim(),
      company: form.company.trim(),
      value: Number(form.value),
      stage: formStage,
      closeDate: new Date(`${form.closeDate}T00:00:00`).toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" }),
      initials: form.company.trim().slice(0, 2).toUpperCase(),
      color: "lavender",
    };
    const updated = [deal, ...records];
    setRecords(updated);
    localStorage.setItem("nexus-deals", JSON.stringify(updated));
    setForm({ name: "", company: "", value: "", closeDate: "" });
    setQuery("");
    setModalOpen(false);
  };

  return <AppShell><PageHeading eyebrow="SALES" title="Deals pipeline" description="Track opportunities and keep your sales moving." action={<><Button variant="secondary" onClick={() => setSortAscending((value) => !value)}><ArrowDownWideNarrow size={15} />Sort by value {sortAscending ? "↑" : "↓"}</Button><Button onClick={() => openNewDeal()}><Plus size={15} />Add deal</Button></>} />
    <div className="toolbar"><div className="toolbar-left"><label className="search-field"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></svg><input aria-label="Search deals" placeholder="Search deals..." value={query} onChange={(event) => setQuery(event.target.value)} /></label></div><div className="toolbar-right"><span className="list-count">{visibleDeals.length} deals · ${total.toLocaleString()} total</span></div></div>
    <div className="deal-board">{stages.map((stage) => { const stageDeals = visibleDeals.filter((deal) => deal.stage === stage); return <div className="deal-column" key={stage}><div className="deal-column-head"><div className="deal-column-label"><span className="deal-stage-dot" style={{ background: stageColors[stage] }} />{stage}<span className="deal-column-count">{stageDeals.length}</span></div><button className="icon-button" aria-label={`Add deal to ${stage}`} onClick={() => openNewDeal(stage)}><Plus size={16} /></button></div>{stageDeals.map((deal) => <Card className="deal-card" key={deal.id}><h3>{deal.name}</h3><div className="deal-card-company"><Avatar initials={deal.initials} color={deal.color} size="small" />{deal.company}</div><div className="deal-card-value">${deal.value.toLocaleString()}</div><div className="deal-card-foot"><span>↗ {deal.id}</span><span>{deal.closeDate}</span></div></Card>)}</div>; })}</div>
    <Modal open={modalOpen} title="Add a deal" description={`Create a sales opportunity in ${formStage}.`} onClose={() => setModalOpen(false)}><form onSubmit={createDeal}><div className="settings-field"><label htmlFor="deal-name">Deal name</label><Input id="deal-name" required autoFocus value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} /></div><div className="settings-field"><label htmlFor="deal-company">Company</label><Input id="deal-company" required value={form.company} onChange={(event) => setForm({ ...form, company: event.target.value })} /></div><div className="settings-field"><label htmlFor="deal-value">Deal value</label><Input id="deal-value" type="number" min="0" step="1" required value={form.value} onChange={(event) => setForm({ ...form, value: event.target.value })} /></div><div className="settings-field"><label htmlFor="deal-close-date">Expected close date</label><Input id="deal-close-date" type="date" required value={form.closeDate} onChange={(event) => setForm({ ...form, closeDate: event.target.value })} /></div><div className="settings-field"><label htmlFor="deal-stage">Stage</label><select id="deal-stage" value={formStage} onChange={(event) => setFormStage(event.target.value as Deal["stage"])}>{stages.map((stage) => <option key={stage}>{stage}</option>)}</select></div><div className="modal-actions"><Button type="button" variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Button><Button type="submit"><Plus size={14} />Add deal</Button></div></form></Modal>
  </AppShell>;
}
