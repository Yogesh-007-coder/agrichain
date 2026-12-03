import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowRight, Building2, Languages, Leaf, ShieldCheck, ShoppingBasket, Sprout, Tractor, Truck } from "lucide-react";
import { demoUsers, type Role } from "../data/demo";
import { useApp } from "../context/AppContext";
import { Button, Select } from "../components/ui";

const roleIcons = { farmer: Tractor, society: Building2, transporter: Truck, consumer: ShoppingBasket };
const roleHome: Record<Role, string> = { farmer: "/farmer/dashboard", society: "/society/dashboard", transporter: "/transporter/dashboard", consumer: "/consumer/home" };

export default function Login() {
  const { t, i18n } = useTranslation();
  const { login } = useApp();
  const navigate = useNavigate();
  const [role, setRole] = useState<Role>("farmer");
  const [user, setUser] = useState(demoUsers.farmer[0]);
  const chooseRole = (next: Role) => { setRole(next); setUser(demoUsers[next][0]); };
  const switchLanguage = () => { const lang = i18n.language === "en" ? "ta" : "en"; i18n.changeLanguage(lang); localStorage.setItem("agrichain-language", lang); };

  return <main className="grid min-h-screen bg-[#f5f7f2] lg:grid-cols-[1.08fr_.92fr]">
    <section className="relative hidden min-h-screen overflow-hidden lg:block">
      <img src="/assets/agri-login.png" alt="Tamil Nadu farmer in a green field" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,46,22,.9)_0%,rgba(5,46,22,.45)_55%,rgba(5,46,22,.12)_100%)]" />
      <div className="relative z-10 flex h-full max-w-2xl flex-col justify-between p-12 xl:p-16">
        <div className="flex items-center gap-3 text-white"><span className="grid h-11 w-11 place-items-center rounded-xl bg-white/15 backdrop-blur"><Sprout className="h-6 w-6" /></span><span className="text-xl font-extrabold tracking-tight">AgriChain</span></div>
        <div className="pb-14 text-white">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-bold uppercase tracking-[.15em] backdrop-blur"><Leaf className="h-3.5 w-3.5" />{t("login.eyebrow")}</div>
          <h1 className="max-w-xl text-5xl font-bold leading-[1.08] tracking-[-.04em] xl:text-6xl">{t("login.title")}</h1>
          <p className="mt-6 max-w-lg text-base leading-7 text-white/75">{t("login.subtitle")}</p>
          <div className="mt-10 flex gap-8 border-t border-white/20 pt-6"><div><p className="text-2xl font-bold">12,400+</p><p className="text-xs text-white/65">Farmers connected</p></div><div><p className="text-2xl font-bold">32</p><p className="text-xs text-white/65">Tamil Nadu districts</p></div><div><p className="text-2xl font-bold">₹4.2 Cr</p><p className="text-xs text-white/65">Fair trade enabled</p></div></div>
        </div>
      </div>
    </section>
    <section className="relative flex items-center justify-center px-4 py-10 sm:px-8">
      <button onClick={switchLanguage} className="absolute right-5 top-5 flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-600 hover:bg-slate-50"><Languages className="h-4 w-4" />{i18n.language === "en" ? "தமிழ்" : "English"}</button>
      <div className="w-full max-w-xl">
        <div className="mb-8 flex items-center gap-3 lg:hidden"><span className="grid h-11 w-11 place-items-center rounded-xl bg-green-700 text-white"><Sprout className="h-6 w-6" /></span><span className="text-xl font-extrabold tracking-tight">Agri<span className="text-green-700">Chain</span></span></div>
        <div className="mb-8"><span className="mb-3 inline-flex rounded-full bg-amber-50 px-2.5 py-1 text-[10px] font-extrabold tracking-wider text-amber-700 ring-1 ring-amber-200">{t("common.demo")}</span><h2 className="text-3xl font-bold tracking-tight text-slate-950">{t("login.cardTitle")}</h2><p className="mt-2 text-sm leading-6 text-slate-500">{t("login.cardSub")}</p></div>
        <p className="mb-3 text-sm font-semibold text-slate-700">{t("login.loginAs")}</p>
        <div className="grid grid-cols-2 gap-3">
          {(Object.keys(roleIcons) as Role[]).map((item) => { const Icon = roleIcons[item]; return <button key={item} onClick={() => chooseRole(item)} className={`flex min-h-24 flex-col items-start justify-between rounded-2xl border p-4 text-left transition ${role === item ? "border-green-700 bg-green-50 text-green-800 ring-2 ring-green-700/10" : "border-slate-200 bg-white text-slate-600 hover:border-green-300"}`}><Icon className="h-5 w-5" /><span className="text-sm font-bold">{t(`login.${item}`)}</span></button>; })}
        </div>
        <div className="mt-5"><Select label={t("login.selectUser")} value={user} onChange={(e) => setUser(e.target.value)}>{demoUsers[role].map((item) => <option key={item}>{item}</option>)}</Select></div>
        <Button className="mt-6 w-full" onClick={() => { login(role, user); navigate(roleHome[role]); }}>{t("login.continue")}<ArrowRight className="h-4 w-4" /></Button>
        <p className="mt-5 flex items-center justify-center gap-2 text-xs text-slate-400"><ShieldCheck className="h-4 w-4 text-green-600" />{t("login.secure")}</p>
      </div>
    </section>
  </main>;
}
