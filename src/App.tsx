import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import "./i18n";
import { AppProvider, useApp } from "./context/AppContext";
import AppLayout from "./layouts/AppLayout";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import FeaturePage from "./pages/FeaturePage";

function AppRoutes() {
  const { user } = useApp();
  return <Routes>
    <Route path="/login" element={<Login />} />
    <Route element={user ? <AppLayout /> : <Navigate to="/login" replace />}>
      <Route path="/farmer/dashboard" element={<Dashboard />} />
      <Route path="/society/dashboard" element={<Dashboard />} />
      <Route path="/transporter/dashboard" element={<Dashboard />} />
      <Route path="/consumer/home" element={<Dashboard />} />
      <Route path="/farmer/*" element={<FeaturePage />} />
      <Route path="/society/*" element={<FeaturePage />} />
      <Route path="/transporter/*" element={<FeaturePage />} />
      <Route path="/consumer/*" element={<FeaturePage />} />
      <Route path="/trace/:batchId" element={<><FeaturePage /></>} />
    </Route>
    <Route path="*" element={<Navigate to={user ? "/farmer/dashboard" : "/login"} replace />} />
  </Routes>;
}

export default function App() {
  return <BrowserRouter><AppProvider><AppRoutes /></AppProvider></BrowserRouter>;
}
