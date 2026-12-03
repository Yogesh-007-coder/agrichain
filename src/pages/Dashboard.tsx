import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { ArrowRight, Boxes, CircleDollarSign, ClipboardList, PackageCheck, ShoppingBasket, Sprout, Truck, Users } from "lucide-react";
import { incomeData, mandiPrices, products } from "../data/demo";
import { useApp } from "../context/AppContext";
import { Button, Card, RowLink, StatCard, StatusBadge } from "../components/ui";

const details = {
  farmer: {
    title: "dashboard.farmerTitle", sub: "dashboard.farmerSub",
    stats: [["dashboard.totalEarnings", "₹78,450", "+12.4% vs last month", CircleDollarSign, "green"], ["dashboard.harvest", "2,840 kg", "+340 kg this month", Sprout, "yellow"], ["dashboard.activeBatches", "6", "3 in transit", Boxes, "blue"], ["dashboard.pending", "₹24,680", "2 settlements", ClipboardList, "purple"]],
  },
  society: {
    title: "dashboard.societyTitle", sub: "dashboard.societySub",
    stats: [["dashboard.activeDemands", "14", "+3 this week", ClipboardList, "green"], ["dashboard.matchedFarmers", "38", "94% fulfilment", Users, "blue"], ["Incoming supply", "8,420 kg", "Next 7 days", Sprout, "yellow"], ["dashboard.procurement", "₹6.82L", "+18% this month", CircleDollarSign, "purple"]],
  },
  transporter: {
    title: "dashboard.transporterTitle", sub: "dashboard.transporterSub",
    stats: [["dashboard.deliveries", "5", "2 completed", Truck, "green"], ["dashboard.activeTrips", "3", "On schedule", ClipboardList, "blue"], ["Monthly earnings", "₹54,800", "+9.8% vs last month", CircleDollarSign, "yellow"], ["dashboard.availableLoads", "12", "Within 60 km", Boxes, "purple"]],
  },
  consumer: {
    title: "dashboard.consumerTitle", sub: "dashboard.consumerSub",
    stats: [["Fresh arrivals", "24", "Harvested today", Sprout, "green"], ["Local farmers", "12", "Within 45 km", Users, "blue"], ["Farm box slots", "8", "Closes Friday", PackageCheck, "yellow"], ["Your fair purchases", "₹2,840", "72% went to farmers", ShoppingBasket, "purple"]],
  },
} as const;

export default function Dashboard() {
  const { t } = useTranslation();
  const { role, addToCart } = useApp();
  const navigate = useNavigate();
  const config = details[role];
  const home: Record<string, string> = { farmer: "/farmer/prices", society: "/society/demands", transporter: "/transporter/loads", consumer: "/consumer/products" };

  return <div>
    <div className="relative mb-6 overflow-hidden rounded-3xl bg-[#124f2f] p-6 text-white md:p-8">
      <div className="absolute -right-10 -top-16 h-56 w-56 rounded-full border-[38px] border-white/5" /><div className="absolute bottom-0 right-24 h-28 w-52 rounded-t-full bg-green-400/10" />
      <div className="relative max-w-2xl"><StatusBadge tone="amber">{t("common.demo")}</StatusBadge><h1 className="mt-4 text-3xl font-bold tracking-[-.03em] md:text-4xl">{t(config.title)}</h1><p className="mt-3 text-sm leading-6 text-green-50/70 md:text-base">{t(config.sub)}</p><Button className="mt-6 bg-white !text-green-800 hover:bg-green-50" onClick={() => navigate(home[role])}>{role === "consumer" ? "Shop farm fresh" : "View today’s opportunities"}<ArrowRight className="h-4 w-4" /></Button></div>
    </div>
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{config.stats.map(([label, value, change, Icon, tone]) => <StatCard key={label} label={t(label)} value={value} change={change} icon={Icon} tone={tone as "green" | "yellow" | "blue" | "purple"} />)}</div>

    {role === "consumer" ? <div className="mt-6">
      <div className="mb-4 flex items-center justify-between"><div><h2 className="text-lg font-bold text-slate-900">Fresh arrivals</h2><p className="text-sm text-slate-500">Harvested nearby, delivered with care</p></div><Button variant="ghost" onClick={() => navigate("/consumer/products")}>Browse all<ArrowRight className="h-4 w-4" /></Button></div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{products.slice(0, 4).map((item) => <Card key={item.id} className="overflow-hidden"><div className="relative h-36 overflow-hidden bg-[#eef4e8] p-5"><div className="absolute -right-4 -top-4 h-28 w-28 rounded-full" style={{ background: `${item.color}18` }} /><Sprout className="h-12 w-12 text-green-700" /><StatusBadge tone="green">Grade {item.grade}</StatusBadge></div><div className="p-4"><h3 className="font-bold text-slate-900">{item.name}</h3><p className="mt-1 text-xs text-slate-500">{item.farmer} · {item.village}</p><div className="mt-4 flex items-end justify-between"><p><span className="text-lg font-bold">₹{item.price}</span><span className="text-xs text-slate-400"> / kg</span></p><Button className="min-h-9 px-3 py-2" onClick={() => addToCart({ id: item.id, name: item.name, price: item.price })}>Add</Button></div></div></Card>)}</div>
    </div> : <div className="mt-6 grid gap-6 xl:grid-cols-[1.55fr_1fr]">
      <Card className="p-5 md:p-6"><div className="mb-5 flex items-center justify-between"><div><h2 className="font-bold text-slate-900">{role === "transporter" ? "Earnings overview" : t("dashboard.monthlyIncome")}</h2><p className="mt-1 text-xs text-slate-500">September 2025 – February 2026</p></div><StatusBadge tone="green">+12.4%</StatusBadge></div><div className="h-64"><ResponsiveContainer width="100%" height="100%"><AreaChart data={incomeData}><defs><linearGradient id="income" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#16a34a" stopOpacity={0.25}/><stop offset="95%" stopColor="#16a34a" stopOpacity={0}/></linearGradient></defs><CartesianGrid vertical={false} stroke="#e2e8f0" strokeDasharray="3 3" /><XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "#94a3b8", fontSize: 11 }} /><YAxis axisLine={false} tickLine={false} tick={{ fill: "#94a3b8", fontSize: 11 }} tickFormatter={(v) => `${v / 1000}k`} /><Tooltip formatter={(v) => [`₹${Number(v).toLocaleString("en-IN")}`, "Income"]} contentStyle={{ borderRadius: 12, borderColor: "#e2e8f0" }} /><Area type="monotone" dataKey="value" stroke="#15803d" strokeWidth={3} fill="url(#income)" /></AreaChart></ResponsiveContainer></div></Card>
      <Card className="overflow-hidden"><div className="flex items-center justify-between border-b border-slate-100 p-5"><div><h2 className="font-bold text-slate-900">{t("dashboard.marketPulse")}</h2><p className="mt-1 text-xs text-slate-500">Live modal prices / kg</p></div><span className="flex items-center gap-1 text-xs font-bold text-green-700"><span className="h-2 w-2 animate-pulse rounded-full bg-green-500" />{t("common.live")}</span></div>{mandiPrices.slice(0, 4).map((item) => <RowLink key={item.crop} title={item.crop} subtitle={item.market} value={`₹${item.modal}`} onClick={() => navigate(role === "farmer" ? "/farmer/prices" : home[role])} />)}</Card>
    </div>}
    <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_1.55fr]">
      <Card className="p-5"><h2 className="font-bold text-slate-900">{t("dashboard.quickActions")}</h2><div className="mt-4 grid grid-cols-2 gap-3">{routeNavFor(role).map((item) => <button key={item.path} onClick={() => navigate(item.path)} className="rounded-xl border border-slate-200 p-4 text-left text-sm font-semibold text-slate-700 transition hover:border-green-300 hover:bg-green-50">{item.label}<ArrowRight className="mt-4 h-4 w-4 text-green-700" /></button>)}</div></Card>
      <Card className="overflow-hidden"><div className="border-b border-slate-100 p-5"><h2 className="font-bold text-slate-900">{t("dashboard.recentOrders")}</h2><p className="mt-1 text-xs text-slate-500">Latest marketplace updates</p></div><RowLink title="Order #AC-8294" subtitle="Kongu Farmers Society · Today, 10:42 AM" value="₹18,240" onClick={() => navigate(`/${role}/orders`)} /><RowLink title="Batch ACB-1048" subtitle="420 kg Tomato · Pickup scheduled" value="In transit" onClick={() => navigate(role === "farmer" ? "/farmer/batches" : home[role])} /><RowLink title="Escrow released" subtitle="Payment completed · Yesterday" value="+₹12,680" onClick={() => navigate(home[role])} /></Card>
    </div>
  </div>;
}

function routeNavFor(role: string) {
  if (role === "farmer") return [{ label: "Create a batch", path: "/farmer/create-batch" }, { label: "Calculate profit", path: "/farmer/profit-calculator" }];
  if (role === "society") return [{ label: "Post demand", path: "/society/demands" }, { label: "Compare bids", path: "/society/bidding" }];
  if (role === "transporter") return [{ label: "Find a load", path: "/transporter/loads" }, { label: "Scan waybill", path: "/transporter/waybill" }];
  return [{ label: "Trace a batch", path: "/consumer/trace" }, { label: "Join farm box", path: "/consumer/farm-box" }];
}
