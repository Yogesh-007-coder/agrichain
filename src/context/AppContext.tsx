import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { useTranslation } from "react-i18next";
import type { Role } from "../data/demo";
import { notificationsSeed } from "../data/demo";

type CartItem = { id: number; name: string; price: number; qty: number };
type Batch = { id: string; crop: string; variety: string; qty: number; grade: string; village: string; status: string };
type Toast = { id: number; message: string };

type AppState = {
  role: Role;
  setRole: (role: Role) => void;
  user: string;
  login: (role: Role, user: string) => void;
  logout: () => void;
  notifications: typeof notificationsSeed;
  markAllRead: () => void;
  cart: CartItem[];
  addToCart: (item: Omit<CartItem, "qty">) => void;
  updateCart: (id: number, delta: number) => void;
  clearCart: () => void;
  batches: Batch[];
  addBatch: (batch: Omit<Batch, "id" | "status">) => void;
  accepted: string[];
  accept: (id: string) => void;
  toast: (message: string) => void;
  toasts: Toast[];
  lite: boolean;
  setLite: (value: boolean) => void;
};

const Context = createContext<AppState | null>(null);

function saved<T>(key: string, fallback: T): T {
  try { return JSON.parse(localStorage.getItem(key) || "") as T; } catch { return fallback; }
}

export function AppProvider({ children }: { children: ReactNode }) {
  const { i18n } = useTranslation();
  const [role, setRoleState] = useState<Role>(() => saved("agrichain-role", "farmer"));
  const [user, setUser] = useState(() => localStorage.getItem("agrichain-user") || "");
  const [notifications, setNotifications] = useState(() => saved("agrichain-notifications", notificationsSeed));
  const [cart, setCart] = useState<CartItem[]>(() => saved("agrichain-cart", []));
  const [batches, setBatches] = useState<Batch[]>(() => saved("agrichain-batches", [
    { id: "ACB-1048", crop: "Tomato", variety: "Sivam", qty: 420, grade: "A", village: "Sulur", status: "In transit" },
    { id: "ACB-1036", crop: "Brinjal", variety: "Ujjala", qty: 280, grade: "A", village: "Sulur", status: "Payment held" },
  ]));
  const [accepted, setAccepted] = useState<string[]>(() => saved("agrichain-accepted", []));
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [lite, setLite] = useState(() => saved("agrichain-lite", false));

  useEffect(() => localStorage.setItem("agrichain-notifications", JSON.stringify(notifications)), [notifications]);
  useEffect(() => localStorage.setItem("agrichain-cart", JSON.stringify(cart)), [cart]);
  useEffect(() => localStorage.setItem("agrichain-batches", JSON.stringify(batches)), [batches]);
  useEffect(() => localStorage.setItem("agrichain-accepted", JSON.stringify(accepted)), [accepted]);
  useEffect(() => localStorage.setItem("agrichain-lite", JSON.stringify(lite)), [lite]);

  const toast = (message: string) => {
    const id = Date.now();
    setToasts((items) => [...items, { id, message }]);
    window.setTimeout(() => setToasts((items) => items.filter((item) => item.id !== id)), 2800);
  };
  const setRole = (next: Role) => {
    setRoleState(next);
    localStorage.setItem("agrichain-role", next);
  };
  const login = (nextRole: Role, nextUser: string) => {
    setRole(nextRole); setUser(nextUser); localStorage.setItem("agrichain-user", nextUser);
  };
  const logout = () => { setUser(""); localStorage.removeItem("agrichain-user"); };
  const addToCart = (item: Omit<CartItem, "qty">) => {
    setCart((items) => items.some((x) => x.id === item.id) ? items.map((x) => x.id === item.id ? { ...x, qty: x.qty + 1 } : x) : [...items, { ...item, qty: 1 }]);
    toast(i18n.t("toast.addedCart"));
  };
  const updateCart = (id: number, delta: number) => setCart((items) => items.map((x) => x.id === id ? { ...x, qty: x.qty + delta } : x).filter((x) => x.qty > 0));
  const addBatch = (batch: Omit<Batch, "id" | "status">) => {
    setBatches((items) => [{ ...batch, id: `ACB-${1050 + items.length}`, status: "Ready for sale" }, ...items]);
    toast(i18n.t("toast.batch"));
  };
  const accept = (id: string) => {
    setAccepted((items) => [...items, id]);
    toast(i18n.t("toast.accepted"));
  };

  return <Context.Provider value={{
    role, setRole, user, login, logout, notifications, markAllRead: () => setNotifications((items) => items.map((x) => ({ ...x, unread: false }))),
    cart, addToCart, updateCart, clearCart: () => setCart([]), batches, addBatch, accepted, accept, toast, toasts, lite, setLite,
  }}>{children}</Context.Provider>;
}

export function useApp() {
  const value = useContext(Context);
  if (!value) throw new Error("useApp must be used inside AppProvider");
  return value;
}
