import { type ComponentType, type ReactNode } from "react";
import { CheckCircle2, ChevronRight, LoaderCircle, Search, Sprout } from "lucide-react";

export function Button({ children, variant = "primary", className = "", ...props }: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "secondary" | "ghost" | "danger" }) {
  const variants = {
    primary: "bg-green-700 text-white hover:bg-green-800 shadow-sm",
    secondary: "bg-green-50 text-green-800 hover:bg-green-100 border border-green-200",
    ghost: "bg-transparent text-slate-600 hover:bg-slate-100",
    danger: "bg-red-50 text-red-700 hover:bg-red-100",
  };
  return <button className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${className}`} {...props}>{children}</button>;
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={`rounded-2xl border border-slate-200/80 bg-white shadow-[0_1px_2px_rgba(15,23,42,.03),0_8px_24px_rgba(15,23,42,.04)] ${className}`}>{children}</section>;
}

export function StatCard({ label, value, change, icon: Icon, tone = "green" }: { label: string; value: string; change: string; icon: ComponentType<{ className?: string }>; tone?: "green" | "yellow" | "blue" | "purple" }) {
  const tones = { green: "bg-green-50 text-green-700", yellow: "bg-amber-50 text-amber-700", blue: "bg-sky-50 text-sky-700", purple: "bg-violet-50 text-violet-700" };
  return <Card className="p-5">
    <div className="flex items-start justify-between">
      <div><p className="text-sm font-medium text-slate-500">{label}</p><p className="mt-2 text-2xl font-bold tracking-tight text-slate-900">{value}</p></div>
      <span className={`rounded-xl p-2.5 ${tones[tone]}`}><Icon className="h-5 w-5" /></span>
    </div>
    <p className="mt-3 text-xs font-medium text-green-700">{change}</p>
  </Card>;
}

export function PageHeader({ title, subtitle, action }: { title: string; subtitle: string; action?: ReactNode }) {
  return <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
    <div><h1 className="text-2xl font-bold tracking-tight text-slate-950 md:text-[28px]">{title}</h1><p className="mt-1.5 max-w-2xl text-sm leading-6 text-slate-500">{subtitle}</p></div>
    {action}
  </div>;
}

export function StatusBadge({ children, tone = "green" }: { children: ReactNode; tone?: "green" | "amber" | "blue" | "red" | "slate" }) {
  const tones = { green: "bg-green-50 text-green-700 ring-green-600/10", amber: "bg-amber-50 text-amber-700 ring-amber-600/10", blue: "bg-sky-50 text-sky-700 ring-sky-600/10", red: "bg-red-50 text-red-700 ring-red-600/10", slate: "bg-slate-100 text-slate-700 ring-slate-600/10" };
  return <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${tones[tone]}`}>{children}</span>;
}

export function Input({ label, ...props }: React.InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return <label className="block text-sm font-medium text-slate-700">{label}<input className="mt-2 h-11 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-green-600 focus:ring-4 focus:ring-green-600/10" {...props} /></label>;
}

export function Select({ label, children, ...props }: React.SelectHTMLAttributes<HTMLSelectElement> & { label: string; children: ReactNode }) {
  return <label className="block text-sm font-medium text-slate-700">{label}<select className="mt-2 h-11 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm text-slate-900 outline-none focus:border-green-600 focus:ring-4 focus:ring-green-600/10" {...props}>{children}</select></label>;
}

export function SearchBar({ value, onChange, placeholder }: { value: string; onChange: (value: string) => void; placeholder: string }) {
  return <div className="relative"><Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" /><input value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 text-sm outline-none focus:border-green-600 focus:ring-4 focus:ring-green-600/10" /></div>;
}

export function EmptyState({ title, text }: { title: string; text: string }) {
  return <Card className="flex min-h-60 flex-col items-center justify-center p-8 text-center"><span className="rounded-full bg-green-50 p-4 text-green-700"><Sprout className="h-7 w-7" /></span><h3 className="mt-4 font-bold text-slate-900">{title}</h3><p className="mt-1 max-w-sm text-sm text-slate-500">{text}</p></Card>;
}

export function LoadingState() {
  return <div className="flex min-h-60 items-center justify-center gap-3 text-sm font-medium text-slate-500"><LoaderCircle className="h-5 w-5 animate-spin text-green-700" />Loading fresh data...</div>;
}

export function ConfirmModal({ open, title, text, onClose, onConfirm }: { open: boolean; title: string; text: string; onClose: () => void; onConfirm: () => void }) {
  if (!open) return null;
  return <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/40 p-4 backdrop-blur-sm" onMouseDown={onClose}>
    <Card className="w-full max-w-sm p-6" ><div onMouseDown={(e) => e.stopPropagation()}>
      <CheckCircle2 className="h-10 w-10 text-green-700" /><h3 className="mt-4 text-lg font-bold text-slate-900">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-500">{text}</p>
      <div className="mt-6 flex justify-end gap-3"><Button variant="ghost" onClick={onClose}>Cancel</Button><Button onClick={() => { onConfirm(); onClose(); }}>Confirm</Button></div>
    </div></Card>
  </div>;
}

export function RowLink({ title, subtitle, value, onClick }: { title: string; subtitle: string; value: string; onClick: () => void }) {
  return <button onClick={onClick} className="flex w-full items-center gap-3 border-b border-slate-100 px-5 py-4 text-left transition last:border-0 hover:bg-slate-50">
    <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-green-500" /><span className="min-w-0 flex-1"><span className="block truncate text-sm font-semibold text-slate-800">{title}</span><span className="mt-0.5 block truncate text-xs text-slate-500">{subtitle}</span></span><span className="text-sm font-bold text-slate-900">{value}</span><ChevronRight className="h-4 w-4 text-slate-400" />
  </button>;
}
