export type Customer = {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  status: "Active" | "Lead" | "Inactive";
  value: number;
  joined: string;
  color: string;
  initials: string;
  role: string;
};

export type Deal = {
  id: string;
  name: string;
  company: string;
  value: number;
  stage: "Lead" | "Contacted" | "Proposal" | "Negotiation" | "Won" | "Lost";
  closeDate: string;
  initials: string;
  color: string;
};

export const customers: Customer[] = [
  { id: "1", name: "Olivia Rhye", company: "Layers", email: "olivia@layers.com", phone: "+1 (555) 012-3456", status: "Active", value: 24000, joined: "Oct 12, 2024", color: "peach", initials: "OR", role: "Marketing Director" },
  { id: "2", name: "Phoenix Baker", company: "Catalog", email: "phoenix@catalog.co", phone: "+1 (555) 023-4567", status: "Active", value: 18600, joined: "Oct 10, 2024", color: "lavender", initials: "PB", role: "Product Manager" },
  { id: "3", name: "Lana Steiner", company: "Circooles", email: "lana@circooles.com", phone: "+1 (555) 034-5678", status: "Lead", value: 12800, joined: "Oct 08, 2024", color: "mint", initials: "LS", role: "Founder & CEO" },
  { id: "4", name: "Demi Wilkinson", company: "Command+R", email: "demi@commandr.ai", phone: "+1 (555) 045-6789", status: "Active", value: 32000, joined: "Oct 05, 2024", color: "blue", initials: "DW", role: "Head of Growth" },
  { id: "5", name: "Candice Wu", company: "Hourglass", email: "candice@hourglass.app", phone: "+1 (555) 056-7890", status: "Inactive", value: 8400, joined: "Oct 03, 2024", color: "pink", initials: "CW", role: "Operations Lead" },
  { id: "6", name: "Natali Craig", company: "Layers", email: "natali@layers.com", phone: "+1 (555) 067-8901", status: "Active", value: 15600, joined: "Sep 28, 2024", color: "yellow", initials: "NC", role: "UX Designer" },
  { id: "7", name: "Drew Cano", company: "Quotient", email: "drew@quotient.com", phone: "+1 (555) 078-9012", status: "Lead", value: 9200, joined: "Sep 25, 2024", color: "mint", initials: "DC", role: "Founder" },
  { id: "8", name: "Orlando Diggs", company: "Sisyphus", email: "orlando@sisyphus.com", phone: "+1 (555) 089-0123", status: "Active", value: 27400, joined: "Sep 20, 2024", color: "peach", initials: "OD", role: "VP of Sales" },
  { id: "9", name: "Andi Lane", company: "Circooles", email: "andi@circooles.com", phone: "+1 (555) 091-2345", status: "Inactive", value: 11200, joined: "Sep 18, 2024", color: "lavender", initials: "AL", role: "Creative Director" },
];

export const deals: Deal[] = [
  { id: "D-1042", name: "Website redesign", company: "Layers", value: 24000, stage: "Lead", closeDate: "Nov 28, 2024", initials: "OR", color: "peach" },
  { id: "D-1043", name: "Product launch", company: "Catalog", value: 18600, stage: "Lead", closeDate: "Dec 04, 2024", initials: "PB", color: "lavender" },
  { id: "D-1044", name: "Brand refresh", company: "Circooles", value: 12800, stage: "Contacted", closeDate: "Nov 21, 2024", initials: "LS", color: "mint" },
  { id: "D-1045", name: "Growth strategy", company: "Command+R", value: 32000, stage: "Contacted", closeDate: "Dec 12, 2024", initials: "DW", color: "blue" },
  { id: "D-1046", name: "Annual subscription", company: "Hourglass", value: 8400, stage: "Proposal", closeDate: "Nov 18, 2024", initials: "CW", color: "pink" },
  { id: "D-1047", name: "CRM implementation", company: "Layers", value: 15600, stage: "Proposal", closeDate: "Nov 30, 2024", initials: "NC", color: "yellow" },
  { id: "D-1048", name: "Sales enablement", company: "Quotient", value: 9200, stage: "Negotiation", closeDate: "Nov 15, 2024", initials: "DC", color: "mint" },
  { id: "D-1049", name: "Enterprise plan", company: "Sisyphus", value: 27400, stage: "Negotiation", closeDate: "Nov 25, 2024", initials: "OD", color: "peach" },
  { id: "D-1050", name: "Design partnership", company: "Circooles", value: 18000, stage: "Won", closeDate: "Nov 08, 2024", initials: "AL", color: "lavender" },
  { id: "D-1051", name: "Pilot program", company: "Catalog", value: 6800, stage: "Lost", closeDate: "Nov 02, 2024", initials: "PB", color: "lavender" },
];

export type Task = { id: string; title: string; company: string; date: string; priority: "High" | "Medium" | "Low"; done: boolean; assignedRole: "manager" | "employee" };
export const tasks: Task[] = [
  { id: "task-olivia-proposal", title: "Send proposal to Olivia", company: "Layers", date: "Today, 2:00 PM", priority: "High", done: false, assignedRole: "manager" },
  { id: "task-phoenix-followup", title: "Follow up with Phoenix", company: "Catalog", date: "Today, 4:30 PM", priority: "Medium", done: false, assignedRole: "employee" },
  { id: "task-contract-review", title: "Review contract terms", company: "Circooles", date: "Tomorrow, 10:00 AM", priority: "High", done: false, assignedRole: "employee" },
  { id: "task-q4-report", title: "Prepare Q4 report", company: "Internal", date: "Nov 18, 2024", priority: "Low", done: true, assignedRole: "manager" },
  { id: "task-product-demo", title: "Schedule product demo", company: "Command+R", date: "Nov 19, 2024", priority: "Medium", done: false, assignedRole: "employee" },
];

export const activities = [
  { name: "Olivia Rhye", action: "moved a deal to", target: "Proposal", time: "10 min ago", color: "peach", initials: "OR" },
  { name: "Phoenix Baker", action: "was added as a new customer", target: "", time: "1 hour ago", color: "lavender", initials: "PB" },
  { name: "Lana Steiner", action: "left a note on", target: "Brand refresh", time: "3 hours ago", color: "mint", initials: "LS" },
  { name: "Demi Wilkinson", action: "completed a task", target: "Review campaign", time: "Yesterday", color: "blue", initials: "DW" },
];
