export type Role = "farmer" | "society" | "transporter" | "consumer";

export const demoUsers: Record<Role, string[]> = {
  farmer: ["M. Kavitha — Sulur", "R. Murugan — Annur", "P. Selvi — Palladam"],
  society: ["Kongu Farmers Society", "Coimbatore Fresh Collective", "Annur Growers Union"],
  transporter: ["S. Karthik — TN 37 BK 2184", "A. Prabhu — TN 38 CQ 6142"],
  consumer: ["Ananya Raman — Coimbatore", "Vijay Kumar — Tiruppur"],
};

export const farmers = [
  { id: 1, name: "M. Kavitha", village: "Sulur", crop: "Tomato", qty: 480, method: "Natural", trust: 96, avatar: "MK" },
  { id: 2, name: "R. Murugan", village: "Annur", crop: "Onion", qty: 620, method: "Organic", trust: 94, avatar: "RM" },
  { id: 3, name: "P. Selvi", village: "Palladam", crop: "Brinjal", qty: 350, method: "Natural", trust: 92, avatar: "PS" },
  { id: 4, name: "N. Arumugam", village: "Sulur", crop: "Banana", qty: 900, method: "Conventional", trust: 89, avatar: "NA" },
  { id: 5, name: "K. Lakshmi", village: "Annur", crop: "Rice", qty: 1200, method: "Organic", trust: 97, avatar: "KL" },
];

export const mandiPrices = [
  { crop: "Tomato", min: 24, modal: 31, max: 38, market: "MGR Market, Coimbatore", change: 8.2 },
  { crop: "Onion", min: 28, modal: 35, max: 42, market: "Annur Uzhavar Sandhai", change: 3.6 },
  { crop: "Brinjal", min: 32, modal: 39, max: 46, market: "Sulur Market", change: -2.1 },
  { crop: "Banana", min: 19, modal: 24, max: 30, market: "Palladam Market", change: 4.8 },
  { crop: "Rice", min: 42, modal: 48, max: 55, market: "Tiruppur Regulated Market", change: 1.4 },
];

export const products = [
  { id: 1, name: "Country Tomato", farmer: "M. Kavitha", village: "Sulur", price: 38, grade: "A", harvest: "Today", available: 180, color: "#ef4444" },
  { id: 2, name: "Small Onion", farmer: "R. Murugan", village: "Annur", price: 46, grade: "A", harvest: "Yesterday", available: 240, color: "#a855f7" },
  { id: 3, name: "Purple Brinjal", farmer: "P. Selvi", village: "Palladam", price: 42, grade: "A", harvest: "Today", available: 95, color: "#7e22ce" },
  { id: 4, name: "Poovan Banana", farmer: "N. Arumugam", village: "Sulur", price: 58, grade: "A", harvest: "2 days ago", available: 320, color: "#eab308" },
  { id: 5, name: "Ponni Rice", farmer: "K. Lakshmi", village: "Annur", price: 72, grade: "A", harvest: "12 Feb 2026", available: 800, color: "#ca8a04" },
];

export const incomeData = [
  { month: "Sep", value: 42000 }, { month: "Oct", value: 51000 }, { month: "Nov", value: 47000 },
  { month: "Dec", value: 68000 }, { month: "Jan", value: 62000 }, { month: "Feb", value: 78450 },
];

export const notificationsSeed = [
  { id: 1, title: "Tomato price is up 8.2%", detail: "Coimbatore modal price is now ₹31/kg", time: "8 min", unread: true },
  { id: 2, title: "Payment released", detail: "₹18,240 for batch ACB-1048", time: "1 hr", unread: true },
  { id: 3, title: "Pickup scheduled", detail: "Karthik arrives tomorrow at 7:30 AM", time: "3 hr", unread: false },
];

export const loads = [
  { id: "LD-2041", from: "Sulur", to: "Coimbatore", crop: "Tomato", weight: 820, distance: 28, pay: 2450 },
  { id: "LD-2042", from: "Annur", to: "Tiruppur", crop: "Onion", weight: 1100, distance: 46, pay: 3800 },
  { id: "LD-2043", from: "Palladam", to: "Erode", crop: "Banana", weight: 1450, distance: 72, pay: 5600 },
];

export const bids = [
  { id: 1, farmer: "M. Kavitha", crop: "Tomato", qty: 420, price: 30, score: 96 },
  { id: 2, farmer: "P. Selvi", crop: "Tomato", qty: 380, price: 29, score: 92 },
  { id: 3, farmer: "R. Mani", crop: "Tomato", qty: 500, price: 32, score: 94 },
];

export const storage = [
  { id: 1, name: "Kongu Cold Hub", location: "Sulur", capacity: "18 / 40 MT", fee: 1.8, available: 22 },
  { id: 2, name: "GreenVault Storage", location: "Palladam", capacity: "31 / 50 MT", fee: 1.5, available: 19 },
];

export const routeNav: Record<Role, { label: string; path: string }[]> = {
  farmer: [
    { label: "dashboard", path: "/farmer/dashboard" }, { label: "prices", path: "/farmer/prices" },
    { label: "profit", path: "/farmer/profit-calculator" }, { label: "grading", path: "/farmer/grading" },
    { label: "createBatch", path: "/farmer/create-batch" }, { label: "batches", path: "/farmer/batches" },
    { label: "ledger", path: "/farmer/ledger" }, { label: "settlements", path: "/farmer/settlements" },
    { label: "voice", path: "/farmer/voice" }, { label: "settings", path: "/farmer/settings" },
  ],
  society: [
    { label: "dashboard", path: "/society/dashboard" }, { label: "demands", path: "/society/demands" },
    { label: "manage", path: "/society/manage" }, { label: "pooling", path: "/society/pooling" },
    { label: "commitments", path: "/society/commitments" }, { label: "bidding", path: "/society/bidding" },
    { label: "storage", path: "/society/storage" }, { label: "orders", path: "/society/orders" },
    { label: "trust", path: "/society/trust" }, { label: "group", path: "/society/group" },
  ],
  transporter: [
    { label: "dashboard", path: "/transporter/dashboard" }, { label: "loads", path: "/transporter/loads" },
    { label: "trips", path: "/transporter/trips" }, { label: "routes", path: "/transporter/routes" },
    { label: "alerts", path: "/transporter/alerts" }, { label: "waybill", path: "/transporter/waybill" },
    { label: "earnings", path: "/transporter/earnings" }, { label: "profile", path: "/transporter/profile" },
  ],
  consumer: [
    { label: "home", path: "/consumer/home" }, { label: "products", path: "/consumer/products" },
    { label: "trace", path: "/consumer/trace" }, { label: "fairShare", path: "/consumer/fair-share" },
    { label: "farmBox", path: "/consumer/farm-box" }, { label: "cart", path: "/consumer/cart" },
    { label: "orders", path: "/consumer/orders" }, { label: "profile", path: "/consumer/profile" },
  ],
};
