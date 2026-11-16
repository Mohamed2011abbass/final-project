"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowLeft, Building2, CalendarDays, Mail, MapPin, Phone, Plus, BriefcaseBusiness } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { Avatar, Badge, Button, Card, CardTitle, LoadingSkeleton, Modal, PageHeading } from "@/components/ui";
import { customers, deals, type Customer } from "@/data/mock-data";

export default function CustomerDetails() {
  const { id } = useParams<{ id: string }>();
  const [customer, setCustomer] = useState<Customer | undefined>(() => customers.find((item) => item.id === id));
  const [loaded, setLoaded] = useState(() => customers.some((item) => item.id === id));
  const [noteOpen, setNoteOpen] = useState(false);
  const [noteDraft, setNoteDraft] = useState("");
  const [notes, setNotes] = useState(["Great conversation! They’re interested in exploring our enterprise plan. Follow up with a tailored proposal next week."]);
  useEffect(() => {
    const seededCustomer = customers.find((item) => item.id === id);
    if (seededCustomer) {
      setCustomer(seededCustomer);
      setLoaded(true);
      return;
    }
    const saved = window.localStorage.getItem("nexus-customers");
    if (!saved) {
      setLoaded(true);
      return;
    }
    try {
      const localCustomers = JSON.parse(saved) as Customer[];
      if (Array.isArray(localCustomers)) setCustomer(localCustomers.find((item) => item.id === id));
      else console.error("Saved customers must be an array.");
    } catch (error) {
      console.error("Unable to load saved customers.", error);
    } finally {
      setLoaded(true);
    }
  }, [id]);
  const addNote = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setNotes((current) => [noteDraft.trim(), ...current]);
    setNoteDraft("");
    setNoteOpen(false);
  };
  if (!loaded) return <AppShell><Card><LoadingSkeleton rows={5} /></Card></AppShell>;
  if (!customer) return <AppShell><PageHeading eyebrow="CUSTOMERS" title="Customer not found" description="This customer may have been removed." action={<Link href="/customers" className="button button-secondary"><ArrowLeft size={15} />All customers</Link>} /></AppShell>;
  const customerDeals = deals.filter((deal) => deal.company === customer.company);
  return <AppShell><PageHeading eyebrow="CUSTOMERS" title={customer.name} description="View and manage customer details." action={<><Link href="/customers" className="button button-secondary"><ArrowLeft size={15} />All customers</Link><Button onClick={() => setNoteOpen(true)}><Plus size={15} />Add note</Button></>} />
    <div className="detail-grid"><div>
      <Card className="section-card"><CardTitle title="Contact information" action={<Badge tone={customer.status}>{customer.status}</Badge>} /><div className="detail-profile"><Avatar initials={customer.initials} color={customer.color} size="large" /><div><h2>{customer.name}</h2><p>{customer.role}</p></div></div><div className="detail-info-grid"><div className="detail-info"><label>Email address</label><strong><Mail size={13} style={{ verticalAlign: "middle", marginRight: 6 }} />{customer.email}</strong></div><div className="detail-info"><label>Phone number</label><strong><Phone size={13} style={{ verticalAlign: "middle", marginRight: 6 }} />{customer.phone}</strong></div><div className="detail-info"><label>Company</label><strong><Building2 size={13} style={{ verticalAlign: "middle", marginRight: 6 }} />{customer.company}</strong></div><div className="detail-info"><label>Customer since</label><strong><CalendarDays size={13} style={{ verticalAlign: "middle", marginRight: 6 }} />{customer.joined}</strong></div><div className="detail-info"><label>Location</label><strong><MapPin size={13} style={{ verticalAlign: "middle", marginRight: 6 }} />San Francisco, CA</strong></div><div className="detail-info"><label>Website</label><strong>{customer.company.toLowerCase()}.com</strong></div></div></Card>
      <Card className="section-card"><CardTitle title="Recent activity" detail="The latest updates for this customer" /><div className="activity-timeline"><div className="timeline-item"><Avatar initials="JD" color="lavender" /><div className="timeline-copy"><p><strong>James Davis</strong> added a note</p><div className="note-box">Great conversation! They’re interested in exploring our enterprise plan. Follow up with a tailored proposal next week.</div><time>Today at 10:24 AM</time></div></div><div className="timeline-item"><Avatar initials={customer.initials} color={customer.color} /><div className="timeline-copy"><p><strong>{customer.name}</strong> had a discovery call</p><time>Yesterday at 2:15 PM</time></div></div><div className="timeline-item"><Avatar initials="JD" color="blue" /><div className="timeline-copy"><p><strong>James Davis</strong> created this contact</p><time>{customer.joined}</time></div></div></div></Card>
    </div><div>
      <Card className="section-card"><CardTitle title="Company details" /><div className="detail-profile"><Avatar initials={customer.company.slice(0, 2).toUpperCase()} color={customer.color} /><div><h2 style={{ fontSize: 14 }}>{customer.company}</h2><p>Technology · 51–200 employees</p></div></div><div className="detail-info-grid"><div className="detail-info"><label>Industry</label><strong>Software & Technology</strong></div><div className="detail-info"><label>Annual revenue</label><strong>$2.4M – $5M</strong></div></div></Card>
      <Card className="section-card"><CardTitle title="Current deals" detail={`${customerDeals.length} deals in pipeline`} /><div>{customerDeals.length ? customerDeals.map((deal) => <div className="deal-mini" key={deal.id}><div><strong>{deal.name}</strong><span><BriefcaseBusiness size={11} style={{ verticalAlign: "middle", marginRight: 4 }} />Closes {deal.closeDate}</span></div><div style={{ textAlign: "right" }}><b>${deal.value.toLocaleString()}</b><span><Badge tone={deal.stage}>{deal.stage}</Badge></span></div></div>) : <p style={{ color: "var(--muted)", fontSize: 11 }}>No deals yet.</p>}</div></Card>
      <Card className="section-card"><CardTitle title="Notes" action={<button className="text-link" onClick={() => setNoteOpen(true)}>+ Add note</button>} />{notes.map((note, index) => <div key={`${index}-${note}`}><div className="note-box">{note}</div><p style={{ color: "#aaa8b7", fontSize: 9, marginBottom: 0 }}>Added by {index === 0 && notes.length > 1 ? "you" : "James Davis"} · Today</p></div>)}</Card>
    </div></div>
    <Modal open={noteOpen} title="Add a note" description={`Add a note to ${customer.name}’s record.`} onClose={() => setNoteOpen(false)}><form onSubmit={addNote}><div className="settings-field"><label htmlFor="customer-note">Note</label><textarea id="customer-note" required rows={4} value={noteDraft} onChange={(event) => setNoteDraft(event.target.value)} /></div><div className="modal-actions"><Button type="button" variant="secondary" onClick={() => setNoteOpen(false)}>Cancel</Button><Button type="submit"><Plus size={14} />Save note</Button></div></form></Modal>
  </AppShell>;
}
