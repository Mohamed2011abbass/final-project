import Link from "next/link";
import { ArrowDown, ArrowUpRight, MoreHorizontal, Search } from "lucide-react";
import type { HTMLAttributes, InputHTMLAttributes, ReactNode, TableHTMLAttributes, ThHTMLAttributes, TdHTMLAttributes } from "react";

export function PageHeading({ eyebrow, title, description, action }: { eyebrow?: string; title: string; description?: string; action?: ReactNode }) {
  return <div className="page-heading"><div>{eyebrow && <div className="eyebrow">{eyebrow}</div>}<h1>{title}</h1>{description && <p>{description}</p>}</div>{action && <div className="heading-action">{action}</div>}</div>;
}

export function Button({ children, variant = "primary", ...props }: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "secondary" | "ghost" }) {
  return <button className={`button button-${variant} ${props.className ?? ""}`} {...props}>{children}</button>;
}

export function Input(props: InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} />;
}

export function Avatar({ initials, color = "lavender", size = "normal" }: { initials: string; color?: string; size?: "normal" | "small" | "large" }) {
  return <span className={`avatar avatar-${color} avatar-${size}`}>{initials}</span>;
}

export function Badge({ children, tone = "neutral" }: { children: ReactNode; tone?: string }) {
  return <span className={`badge badge-${tone.toLowerCase()}`}><span className="badge-dot" />{children}</span>;
}

export function Card({ children, className = "", ...props }: HTMLAttributes<HTMLElement>) {
  return <section className={`card ${className}`} {...props}>{children}</section>;
}

export function Table({ children, className = "", ...props }: TableHTMLAttributes<HTMLTableElement>) {
  return <table className={`data-table ${className}`} {...props}>{children}</table>;
}

export function TableHeader({ children, ...props }: HTMLAttributes<HTMLTableSectionElement>) {
  return <thead {...props}>{children}</thead>;
}

export function TableBody({ children, ...props }: HTMLAttributes<HTMLTableSectionElement>) {
  return <tbody {...props}>{children}</tbody>;
}

export function TableRow({ children, ...props }: HTMLAttributes<HTMLTableRowElement>) {
  return <tr {...props}>{children}</tr>;
}

export function TableHead({ children, ...props }: ThHTMLAttributes<HTMLTableCellElement>) {
  return <th {...props}>{children}</th>;
}

export function TableCell({ children, ...props }: TdHTMLAttributes<HTMLTableCellElement>) {
  return <td {...props}>{children}</td>;
}

export function CardTitle({ title, detail, action }: { title: string; detail?: string; action?: ReactNode }) {
  return <div className="card-title-row"><div><h2>{title}</h2>{detail && <p>{detail}</p>}</div>{action}</div>;
}

export function SearchField({ value, onChange, placeholder = "Search..." }: { value: string; onChange: (value: string) => void; placeholder?: string }) {
  return <label className="search-field"><Search size={16} /><input value={value} onChange={(event) => onChange(event.target.value)} placeholder={placeholder} aria-label={placeholder} /></label>;
}

export function AvatarName({ name, detail, initials, color }: { name: string; detail: string; initials: string; color: string }) {
  return <div className="avatar-name"><Avatar initials={initials} color={color} /><div><strong>{name}</strong><span>{detail}</span></div></div>;
}

export function SortButton({ label, active, direction, onClick }: { label: string; active: boolean; direction: "asc" | "desc"; onClick: () => void }) {
  return <button className={`sort-button ${active ? "active" : ""}`} onClick={onClick}>{label}{active && (direction === "asc" ? <ArrowUpRight size={13} /> : <ArrowDown size={13} />)}</button>;
}

export function EmptyState({ title, detail }: { title: string; detail: string }) {
  return <div className="empty-state"><div className="empty-icon"><Search size={20} /></div><strong>{title}</strong><p>{detail}</p></div>;
}

export function Dropdown({ value, onChange, options, label }: { value: string; onChange: (value: string) => void; options: { value: string; label: string }[]; label: string }) {
  return <select className="filter-select" value={value} onChange={(event) => onChange(event.target.value)} aria-label={label}>{options.map((option) => <option value={option.value} key={option.value}>{option.label}</option>)}</select>;
}

export function Pagination({ page, pageCount, total, pageSize, onChange }: { page: number; pageCount: number; total: number; pageSize: number; onChange: (page: number) => void }) {
  return <div className="table-footer"><span>Showing {total ? (page - 1) * pageSize + 1 : 0}–{Math.min(page * pageSize, total)} of {total} customers</span><div className="pagination"><button disabled={page === 1} onClick={() => onChange(page - 1)}>← Previous</button>{Array.from({ length: pageCount }, (_, index) => <button key={index} className={page === index + 1 ? "page-current" : ""} aria-current={page === index + 1 ? "page" : undefined} onClick={() => onChange(index + 1)}>{index + 1}</button>)}<button disabled={page === pageCount} onClick={() => onChange(page + 1)}>Next →</button></div></div>;
}

export function LoadingSkeleton({ rows = 4 }: { rows?: number }) {
  return <div className="loading-skeleton" aria-label="Loading content" role="status">{Array.from({ length: rows }, (_, index) => <span key={index} />)}</div>;
}

export function Modal({ open, title, description, onClose, children }: { open: boolean; title: string; description?: string; onClose: () => void; children: ReactNode }) {
  if (!open) return null;
  return <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}><section className="modal-card" role="dialog" aria-modal="true" aria-labelledby="modal-title"><button type="button" className="modal-close" aria-label="Close dialog" onClick={onClose}>×</button><h2 id="modal-title">{title}</h2>{description && <p>{description}</p>}{children}</section></div>;
}

export function ViewAllLink({ href, children = "View all" }: { href: string; children?: ReactNode }) {
  return <Link className="text-link" href={href}>{children}<ArrowUpRight size={14} /></Link>;
}

export function IconButton({ label }: { label: string }) {
  return <button className="icon-button" aria-label={label}><MoreHorizontal size={18} /></button>;
}
