import { useState, type ComponentType } from "react";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  Bell, Box, Boxes, Calculator, ChartNoAxesCombined, ChevronDown, CircleDollarSign, CloudSun,
  Gavel, HandCoins, Home, Languages, LayoutDashboard, Leaf, Menu, Mic, PackageCheck, QrCode,
  Search, Settings, ShoppingBasket, ShoppingCart, Snowflake, Sprout, Store, Truck, UserRound,
  Users, WalletCards, Warehouse, X,
} from "lucide-react";
import { routeNav, type Role } from "../data/demo";
import { useApp } from "../context/AppContext";
import { Button } from "../components/ui";

const iconMap: Record<string, ComponentType<{ className?: string }>> = {
  dashboard: LayoutDashboard, home: Home, prices: ChartNoAxesCombined, profit: Calculator, grading: Leaf,
  createBatch: Sprout, batches: Boxes, ledger: WalletCards, settlements: CircleDollarSign, voice: Mic, settings: Settings,
  demands: PackageCheck, manage: Box, pooling: Users, commitments: HandCoins, bidding: Gavel, storage: Snowflake,
  orders: ShoppingBasket, trust: Users, group: Users, loads: Truck, trips: Truck, routes: ChartNoAxesCombined,
  alerts: CloudSun, waybill: QrCode, earnings: CircleDollarSign, profile: UserRound, products: Store,
  trace: QrCode, fairShare: HandCoins, farmBox: PackageCheck, cart: ShoppingCart,
};

const roleLabels: Record<Role, string> = { farmer: "Farmer", society: "Society / Buyer", transporter: "Transporter", consumer: "Consumer" };
const roleHome: Record<Role, string> = { farmer: "/farmer/dashboard", society: "/society/dashboard", transporter: "/transporter/dashboard", consumer: "/consumer/home" };

function Brand({ compact = false }: { compact?: boolean }) {
  return <div className="flex items-center gap-2.5"><span className="grid h-10 w-10 place-items-center rounded-xl bg-green-700 text-white shadow-sm"><Sprout className="h-5 w-5" /></span>{!compact && <div><p className="text-lg font-extrabold leading-none tracking-tight text-slate-950">Agri<span className="text-green-700">Chain</span></p><p className="mt-1 text-[10px] font-medium text-slate-400">FARM TO FUTURE</p></div>}</div>;
}

function RoleSwitcher() {
  const { role, setRole } = useApp();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  return <div className="relative">
    <button onClick={() => setOpen(!open)} className="flex h-11 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-700 transition hover:border-green-300">
      <span className="hidden text-slate-400 sm:inline">Viewing as</span><span>{roleLabels[role]}</span><ChevronDown className="h-4 w-4 text-slate-400" />
    </button>
    {open && <div className="absolute right-0 top-13 z-50 w-56 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl">
      {(Object.keys(roleLabels) as Role[]).map((item) => <button key={item} onClick={() => { setRole(item); navigate(roleHome[item]); setOpen(false); }} className={`flex w-full items-center rounded-xl px-3 py-2.5 text-left text-sm font-semibold ${role === item ? "bg-green-50 text-green-800" : "text-slate-600 hover:bg-slate-50"}`}>{roleLabels[item]}</button>)}
    </div>}
  </div>;
}

function NotificationPanel({ close }: { close: () => void }) {
  const { t } = useTranslation();
  const { notifications, markAllRead } = useApp();
  return <div className="absolute right-0 top-13 z-50 w-[min(360px,calc(100vw-24px))] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
    <div className="flex items-center justify-between border-b border-slate-100 p-4"><div><h3 className="font-bold text-slate-900">{t("common.notifications")}</h3><p className="text-xs text-slate-500">{notifications.filter((n) => n.unread).length} unread updates</p></div><button onClick={() => { markAllRead(); close(); }} className="text-xs font-semibold text-green-700 hover:underline">{t("common.markRead")}</button></div>
    {notifications.map((n) => <button key={n.id} onClick={close} className="flex w-full gap-3 border-b border-slate-100 p-4 text-left last:border-0 hover:bg-slate-50"><span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${n.unread ? "bg-green-500" : "bg-slate-200"}`} /><span><span className="block text-sm font-semibold text-slate-800">{n.title}</span><span className="mt-1 block text-xs leading-5 text-slate-500">{n.detail} · {n.time}</span></span></button>)}
  </div>;
}

function Sidebar({ mobile, close }: { mobile?: boolean; close?: () => void }) {
  const { t } = useTranslation();
  const { role, logout } = useApp();
  const navigate = useNavigate();
  return <aside className={`${mobile ? "fixed inset-y-0 left-0 z-50 w-72 shadow-2xl" : "fixed inset-y-0 left-0 hidden w-[252px] lg:flex"} flex-col border-r border-slate-200 bg-white`}>
    <div className="flex h-20 items-center justify-between px-5"><Brand />{mobile && <button onClick={close} className="rounded-lg p-2 hover:bg-slate-100"><X className="h-5 w-5" /></button>}</div>
    <nav className="flex-1 overflow-y-auto px-3 pb-4">
      <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-[.16em] text-slate-400">Workspace</p>
      {routeNav[role].map((item) => {
        const Icon = iconMap[item.label] || LayoutDashboard;
        return <NavLink key={item.path} to={item.path} onClick={close} className={({ isActive }) => `mb-1 flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-semibold transition ${isActive ? "bg-green-700 text-white shadow-sm" : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"}`}><Icon className="h-[18px] w-[18px]" />{t(`nav.${item.label}`)}</NavLink>;
      })}
    </nav>
    <div className="border-t border-slate-100 p-4"><div className="mb-3 rounded-xl bg-[#f4f8ef] p-3"><p className="text-xs font-bold text-green-800">Need help?</p><p className="mt-1 text-[11px] leading-4 text-slate-500">Call AgriChain support at 1800-420-2724</p></div><button onClick={() => { logout(); navigate("/login"); }} className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-500 hover:bg-slate-100"><UserRound className="h-4 w-4" />{t("common.logout")}</button></div>
  </aside>;
}

export default function AppLayout() {
  const { t, i18n } = useTranslation();
  const { role, user, notifications, cart, toasts } = useApp();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobile, setMobile] = useState(false);
  const [notice, setNotice] = useState(false);
  const [mobileSearch, setMobileSearch] = useState(false);
  const current = routeNav[role].find((item) => item.path === location.pathname);
  const unread = notifications.filter((n) => n.unread).length;
  const switchLanguage = () => { const lang = i18n.language === "en" ? "ta" : "en"; i18n.changeLanguage(lang); localStorage.setItem("agrichain-language", lang); };

  return <div className="min-h-screen bg-[#f7f9f5] text-slate-900">
    <Sidebar />
    {mobile && <><div className="fixed inset-0 z-40 bg-slate-950/30 backdrop-blur-sm lg:hidden" onClick={() => setMobile(false)} /><Sidebar mobile close={() => setMobile(false)} /></>}
    <div className="lg:pl-[252px]">
      <header className="sticky top-0 z-30 flex h-17 items-center border-b border-slate-200/80 bg-white/95 px-4 backdrop-blur md:px-7">
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <button onClick={() => setMobile(true)} className="rounded-xl p-2.5 hover:bg-slate-100 lg:hidden"><Menu className="h-5 w-5" /></button>
          <div className="lg:hidden"><Brand compact /></div>
          <div className="hidden min-w-0 lg:block"><p className="text-xs font-medium text-slate-400">Workspace / {roleLabels[role]}</p><p className="truncate text-sm font-bold text-slate-800">{current ? t(`nav.${current.label}`) : t("common.overview")}</p></div>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => setMobileSearch(!mobileSearch)} className="rounded-xl p-2.5 text-slate-500 hover:bg-slate-100 xl:hidden"><Search className="h-5 w-5" /></button>
          <div className="relative hidden xl:block"><Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" /><input onKeyDown={(e) => { if (e.key === "Enter") navigate(`/${role}/${role === "consumer" ? "products" : "dashboard"}`); }} placeholder={t("common.search")} className="h-10 w-64 rounded-xl bg-slate-100 pl-9 pr-3 text-sm outline-none focus:ring-2 focus:ring-green-600/20" /></div>
          <span className="hidden rounded-full bg-amber-50 px-2.5 py-1 text-[10px] font-extrabold tracking-wide text-amber-700 ring-1 ring-amber-200 sm:inline">{t("common.demo")}</span>
          <RoleSwitcher />
          <button onClick={switchLanguage} className="flex h-10 items-center gap-2 rounded-xl px-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-100"><Languages className="h-4 w-4" /><span className="hidden md:inline">{i18n.language === "en" ? "தமிழ்" : "EN"}</span></button>
          <div className="relative"><button onClick={() => setNotice(!notice)} className="relative rounded-xl p-2.5 text-slate-600 hover:bg-slate-100"><Bell className="h-5 w-5" />{unread > 0 && <span className="absolute right-2 top-1.5 grid h-4 min-w-4 place-items-center rounded-full bg-red-500 px-1 text-[9px] font-bold text-white">{unread}</span>}</button>{notice && <NotificationPanel close={() => setNotice(false)} />}</div>
          {role === "consumer" && <button onClick={() => navigate("/consumer/cart")} className="relative rounded-xl p-2.5 text-slate-600 hover:bg-slate-100"><ShoppingCart className="h-5 w-5" />{cart.length > 0 && <span className="absolute right-1.5 top-1 h-4 min-w-4 rounded-full bg-green-700 px-1 text-[9px] font-bold text-white">{cart.reduce((a, x) => a + x.qty, 0)}</span>}</button>}
          <div className="hidden items-center gap-2 border-l border-slate-200 pl-3 md:flex"><span className="grid h-9 w-9 place-items-center rounded-full bg-green-100 text-xs font-bold text-green-800">{user.slice(0, 2).toUpperCase() || "MK"}</span><span className="hidden max-w-28 truncate text-xs font-bold text-slate-700 xl:block">{user.split("—")[0]}</span></div>
        </div>
      </header>
      {mobileSearch && <div className="border-b border-slate-200 bg-white p-3 xl:hidden"><input autoFocus placeholder={t("common.search")} className="h-11 w-full rounded-xl bg-slate-100 px-4 text-sm outline-none" /></div>}
      <main className="mx-auto max-w-[1500px] p-4 pb-24 md:p-7 lg:pb-8"><Outlet /></main>
    </div>
    <nav className="fixed inset-x-0 bottom-0 z-30 grid h-18 grid-cols-5 border-t border-slate-200 bg-white px-2 pb-[env(safe-area-inset-bottom)] lg:hidden">
      {routeNav[role].slice(0, 4).map((item) => { const Icon = iconMap[item.label] || Home; return <NavLink key={item.path} to={item.path} className={({ isActive }) => `flex flex-col items-center justify-center gap-1 text-[10px] font-semibold ${isActive ? "text-green-700" : "text-slate-400"}`}><Icon className="h-5 w-5" /><span className="max-w-16 truncate">{t(`nav.${item.label}`)}</span></NavLink>; })}
      <button onClick={() => setMobile(true)} className="flex flex-col items-center justify-center gap-1 text-[10px] font-semibold text-slate-400"><Menu className="h-5 w-5" />More</button>
    </nav>
    <div className="fixed right-4 top-20 z-[110] space-y-2">{toasts.map((item) => <div key={item.id} className="flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white shadow-xl"><span className="h-2 w-2 rounded-full bg-green-400" />{item.message}</div>)}</div>
  </div>;
}
