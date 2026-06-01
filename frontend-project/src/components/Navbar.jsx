import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

import {
  LayoutDashboard,
  Users,
  Truck,
  Package,
  FileBarChart,
  LogOut,
  Warehouse,
  UserCircle,
  Menu,
  X,
} from "lucide-react";

function Navbar() {
  const location = useLocation();

  const [open, setOpen] = useState(false);

  const isActive = (path) =>
    location.pathname === path;

  const closeMenu = () => setOpen(false);

  return (
    <>
      {/* Mobile Top Bar */}

      <div className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-slate-900 text-white flex items-center justify-between px-4 py-4 shadow-lg">

        <div className="flex items-center gap-2">
          <Warehouse size={24} />
          <h1 className="font-bold text-xl">
            SCMS
          </h1>
        </div>

        <button
          onClick={() => setOpen(true)}
        >
          <Menu size={28} />
        </button>

      </div>

      {/* Overlay */}

      {open && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 z-40"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Sidebar */}

      <aside
        className={`
          fixed top-0 left-0 z-50
          h-screen w-72
          bg-gradient-to-b
          from-slate-900
          via-slate-800
          to-slate-900
          text-white
          shadow-2xl
          transform
          transition-transform
          duration-300

          ${
            open
              ? "translate-x-0"
              : "-translate-x-full"
          }

          lg:translate-x-0
        `}
      >
        {/* Header */}

        <div className="border-b border-slate-700 p-5">

          <div className="flex justify-between items-center">

            <div className="flex items-center gap-3">

              <div className="bg-blue-600 p-2 rounded-lg">
                <Warehouse size={24} />
              </div>

              <div>
                <h1 className="font-bold text-xl">
                  SCMS
                </h1>

                <p className="text-xs text-slate-400">
                  Supply Chain System
                </p>
              </div>

            </div>

            <button
              className="lg:hidden"
              onClick={() => setOpen(false)}
            >
              <X size={24} />
            </button>

          </div>

        </div>

        {/* User */}

        <div className="p-5 border-b border-slate-700">

          <div className="flex items-center gap-3">

            <UserCircle
              size={45}
              className="text-slate-300"
            />

            <div>
              <h3 className="font-semibold">
                Procurement Officer
              </h3>

              <p className="text-xs text-slate-400">
                SupplyNet Ltd
              </p>
            </div>

          </div>

        </div>

        {/* Menu */}

        <nav className="p-4 flex flex-col gap-2">

          <Link
            to="/dashboard"
            onClick={closeMenu}
            className={`flex items-center gap-3 p-3 rounded-lg transition ${
              isActive("/dashboard")
                ? "bg-blue-600"
                : "hover:bg-slate-700"
            }`}
          >
            <LayoutDashboard size={20} />
            Dashboard
          </Link>

          <Link
            to="/suppliers"
            onClick={closeMenu}
            className={`flex items-center gap-3 p-3 rounded-lg transition ${
              isActive("/suppliers")
                ? "bg-blue-600"
                : "hover:bg-slate-700"
            }`}
          >
            <Users size={20} />
            Suppliers
          </Link>

          <Link
            to="/shipments"
            onClick={closeMenu}
            className={`flex items-center gap-3 p-3 rounded-lg transition ${
              isActive("/shipments")
                ? "bg-blue-600"
                : "hover:bg-slate-700"
            }`}
          >
            <Truck size={20} />
            Shipments
          </Link>

          <Link
            to="/deliveries"
            onClick={closeMenu}
            className={`flex items-center gap-3 p-3 rounded-lg transition ${
              isActive("/deliveries")
                ? "bg-blue-600"
                : "hover:bg-slate-700"
            }`}
          >
            <Package size={20} />
            Deliveries
          </Link>

          <Link
            to="/reports"
            onClick={closeMenu}
            className={`flex items-center gap-3 p-3 rounded-lg transition ${
              isActive("/reports")
                ? "bg-blue-600"
                : "hover:bg-slate-700"
            }`}
          >
            <FileBarChart size={20} />
            Reports
          </Link>

        </nav>

        {/* Logout */}

        <div className="absolute bottom-5 left-0 w-full px-4">

          <Link
            to="/logout"
            onClick={closeMenu}
            className="flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 p-3 rounded-lg transition"
          >
            <LogOut size={18} />
            Logout
          </Link>

        </div>

      </aside>
    </>
  );
}

export default Navbar;