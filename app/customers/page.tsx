"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Download, Plus } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { AvatarName, Badge, Button, Card, Dropdown, EmptyState, Input, Modal, PageHeading, Pagination, SearchField, SortButton, Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui";
import { customers, type Customer } from "@/data/mock-data";

export default function CustomersPage() {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("All statuses");
  const [sort, setSort] = useState<"asc" | "desc">("asc");
  const [page, setPage] = useState(1);
  const [records, setRecords] = useState(customers);
  const [modalOpen, setModalOpen] = useState(false);
  const [newCustomer, setNewCustomer] = useState({ name: "", company: "", email: "", phone: "" });
  useEffect(() => {
    const saved = window.localStorage.getItem("nexus-customers");
    if (!saved) return;
    try {
      const localCustomers = JSON.parse(saved) as Customer[];
      if (Array.isArray(localCustomers)) setRecords([...localCustomers, ...customers]);
      else console.error("Saved customers must be an array.");
    } catch (error) {
      console.error("Unable to load saved customers.", error);
    }
  }, []);
  const filtered = useMemo(() => records.filter((customer) => {
    const matches = `${customer.name} ${customer.company} ${customer.email}`.toLowerCase().includes(query.toLowerCase());
    return matches && (status === "All statuses" || customer.status === status);
  }).sort((a, b) => sort === "asc" ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name)), [records, query, status, sort]);
  const pageSize = 6;
  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));
  const current = filtered.slice((page - 1) * pageSize, page * pageSize);
  const changeQuery = (value: string) => { setQuery(value); setPage(1); };
  const changeStatus = (value: string) => { setStatus(value); setPage(1); };
  const addCustomer = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const initials = newCustomer.name.trim().split(/\s+/).map((part) => part[0]).slice(0, 2).join("").toUpperCase();
    const customer: Customer = { id: `local-${Date.now()}`, ...newCustomer, name: newCustomer.name.trim(), company: newCustomer.company.trim(), email: newCustomer.email.trim(), phone: newCustomer.phone.trim(), status: "Lead", value: 0, joined: new Date().toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" }), color: "lavender", initials, role: "New contact" };
    setRecords((items) => [customer, ...items]);
    const localCustomers = [...records.filter((item) => item.id.startsWith("local-")), customer];
    window.localStorage.setItem("nexus-customers", JSON.stringify(localCustomers));
    setNewCustomer({ name: "", company: "", email: "", phone: "" });
    setQuery("");
    setStatus("All statuses");
    setPage(1);
    setModalOpen(false);
  };
  const exportCustomers = () => {
    const columns = ["Name", "Company", "Email", "Phone", "Status", "Deal value", "Joined"];
    const rows = records.map((customer) => [customer.name, customer.company, customer.email, customer.phone, customer.status, customer.value, customer.joined]);
    const csv = [columns, ...rows].map((row) => row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(",")).join("\r\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "nexus-customers.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  return <AppShell><PageHeading eyebrow="RELATIONSHIPS" title="Customers" description="Manage your contacts and build stronger relationships." action={<><Button variant="secondary" onClick={exportCustomers}><Download size={15} />Export</Button><Button onClick={() => setModalOpen(true)}><Plus size={15} />Add customer</Button></>} />
    <div className="toolbar"><div className="toolbar-left"><SearchField value={query} onChange={changeQuery} placeholder="Search customers..." /><Dropdown value={status} onChange={changeStatus} label="Filter by status" options={[{ value: "All statuses", label: "All statuses" }, { value: "Active", label: "Active" }, { value: "Lead", label: "Lead" }, { value: "Inactive", label: "Inactive" }]} /></div><div className="toolbar-right"><span className="list-count">{filtered.length} customers</span></div></div>
    <Card className="table-card"><div className="table-scroll"><Table><TableHeader><TableRow><TableHead><SortButton label="NAME" active direction={sort} onClick={() => setSort(sort === "asc" ? "desc" : "asc")} /></TableHead><TableHead>COMPANY</TableHead><TableHead>STATUS</TableHead><TableHead>PHONE</TableHead><TableHead>DEAL VALUE</TableHead><TableHead>ADDED</TableHead><TableHead /></TableRow></TableHeader><TableBody>{current.map((customer) => <TableRow key={customer.id}><TableCell><AvatarName name={customer.name} detail={customer.email} initials={customer.initials} color={customer.color} /></TableCell><TableCell>{customer.company}</TableCell><TableCell><Badge tone={customer.status}>{customer.status}</Badge></TableCell><TableCell>{customer.phone}</TableCell><TableCell><strong className="customer-link">${customer.value.toLocaleString()}</strong></TableCell><TableCell>{customer.joined}</TableCell><TableCell><Link className="text-link" href={`/customers/${customer.id}`}>View <span>→</span></Link></TableCell></TableRow>)}</TableBody></Table>{current.length === 0 && <EmptyState title="No customers found" detail="Try adjusting your search or filters." />}</div>
      <Pagination page={page} pageCount={pageCount} total={filtered.length} pageSize={pageSize} onChange={setPage} /></Card>
    <Modal open={modalOpen} title="Add a customer" description="Add a new contact to your customer list." onClose={() => setModalOpen(false)}><form onSubmit={addCustomer}><div className="settings-field"><label htmlFor="new-customer-name">Full name</label><Input id="new-customer-name" required autoFocus value={newCustomer.name} onChange={(event) => setNewCustomer({ ...newCustomer, name: event.target.value })} /></div><div className="settings-field"><label htmlFor="new-customer-company">Company</label><Input id="new-customer-company" required value={newCustomer.company} onChange={(event) => setNewCustomer({ ...newCustomer, company: event.target.value })} /></div><div className="settings-field"><label htmlFor="new-customer-email">Email address</label><Input id="new-customer-email" required type="email" value={newCustomer.email} onChange={(event) => setNewCustomer({ ...newCustomer, email: event.target.value })} /></div><div className="settings-field"><label htmlFor="new-customer-phone">Phone number</label><Input id="new-customer-phone" required type="tel" value={newCustomer.phone} onChange={(event) => setNewCustomer({ ...newCustomer, phone: event.target.value })} /></div><div className="modal-actions"><Button type="button" variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Button><Button type="submit"><Plus size={14} />Add customer</Button></div></form></Modal>
  </AppShell>;
}
