import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./components/Home";
import Login from "./components/Login";

import Dashboard from "./components/Dashboard";
import Suppliers from "./components/Suppliers";
import Shipments from "./components/Shipments";
import Deliveries from "./components/Deliveries";
import Reports from "./components/Reports";
import Logout from "./components/Logout";
import NotFound from "./components/NotFound";
import CreateAccount from "./components/CreateAccount";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Public Pages */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/create-account" element={<CreateAccount />} />

        {/* Protected Pages */}
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/suppliers" element={<Suppliers />} />
        <Route path="/shipments" element={<Shipments />} />
        <Route path="/deliveries" element={<Deliveries />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/logout" element={<Logout />} />

        {/* 404 Page */}
        <Route path="*" element={<NotFound />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;