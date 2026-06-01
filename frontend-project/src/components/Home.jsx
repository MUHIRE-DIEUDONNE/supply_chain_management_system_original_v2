import { Link } from "react-router-dom";
import {
  Truck,
  Users,
  Package,
  BarChart3,
  ArrowRight,
  ShieldCheck,
  Globe,
  Warehouse,
} from "lucide-react";

function Home() {
  return (
    <div className="min-h-screen bg-slate-50">

      {/* Navbar */}

      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6">

          <div className="flex justify-between items-center h-20">

            <div className="flex items-center gap-3">
              <div className="bg-blue-600 p-2 rounded-xl">
                <Warehouse
                  size={28}
                  className="text-white"
                />
              </div>

              <div>
                <h1 className="font-bold text-2xl">
                  SupplyNet
                </h1>

                <p className="text-xs text-slate-500">
                  Supply Chain Management
                </p>
              </div>
            </div>

            <div className="flex gap-3">

              <Link
                to="/login"
                className="px-5 py-2 rounded-lg border border-slate-300 hover:bg-slate-100"
              >
                Login
              </Link>

              <Link
                to="/create-account"
                className="px-5 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
              >
                CreateAccount
              </Link>

            </div>

          </div>

        </div>
      </nav>

      {/* Hero */}

      <section className="bg-gradient-to-r from-blue-700 via-blue-600 to-cyan-500 text-white">

        <div className="max-w-7xl mx-auto px-6 py-24">

          <div className="grid lg:grid-cols-2 gap-12 items-center">

            <div>

              <span className="bg-white/20 px-4 py-2 rounded-full text-sm">
                Modern Logistics Platform
              </span>

              <h1 className="text-5xl lg:text-6xl font-bold mt-6 leading-tight">
                Smart Supply Chain
                Management System
              </h1>

              <p className="mt-6 text-lg text-blue-100">
                Manage suppliers, shipments,
                deliveries and generate reports
                efficiently from one secure
                platform.
              </p>

              <div className="flex flex-wrap gap-4 mt-8">

                <Link
                  to="/login"
                  className="bg-white text-blue-700 px-6 py-3 rounded-xl font-semibold flex items-center gap-2 hover:scale-105 transition"
                >
                  Get Started
                  <ArrowRight size={18} />
                </Link>

                <Link
                  to="/create-acccount"
                  className="border border-white px-6 py-3 rounded-xl hover:bg-white hover:text-blue-700 transition"
                >
                  Create Account
                </Link>

              </div>

            </div>

            <div className="flex justify-center">

              <div className="bg-white/10 backdrop-blur-md p-10 rounded-3xl">

                <div className="grid grid-cols-2 gap-6">

                  <div className="bg-white p-6 rounded-2xl text-blue-700 text-center">
                    <Users size={40} className="mx-auto" />
                    <h3 className="font-bold mt-3">
                      Suppliers
                    </h3>
                  </div>

                  <div className="bg-white p-6 rounded-2xl text-green-700 text-center">
                    <Truck size={40} className="mx-auto" />
                    <h3 className="font-bold mt-3">
                      Shipments
                    </h3>
                  </div>

                  <div className="bg-white p-6 rounded-2xl text-orange-700 text-center">
                    <Package size={40} className="mx-auto" />
                    <h3 className="font-bold mt-3">
                      Deliveries
                    </h3>
                  </div>

                  <div className="bg-white p-6 rounded-2xl text-purple-700 text-center">
                    <BarChart3 size={40} className="mx-auto" />
                    <h3 className="font-bold mt-3">
                      Reports
                    </h3>
                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* Features */}

      <section className="py-20">

        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-14">

            <h2 className="text-4xl font-bold">
              Why Choose SupplyNet?
            </h2>

            <p className="text-slate-500 mt-4">
              Everything needed for supply chain
              operations.
            </p>

          </div>

          <div className="grid md:grid-cols-3 gap-8">

            <div className="bg-white p-8 rounded-2xl shadow-lg">

              <ShieldCheck
                size={50}
                className="text-blue-600"
              />

              <h3 className="font-bold text-xl mt-4">
                Secure Access
              </h3>

              <p className="text-slate-600 mt-3">
                Session-based authentication
                keeps data protected.
              </p>

            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg">

              <Globe
                size={50}
                className="text-green-600"
              />

              <h3 className="font-bold text-xl mt-4">
                Anywhere Access
              </h3>

              <p className="text-slate-600 mt-3">
                Manage logistics operations from
                any device.
              </p>

            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg">

              <BarChart3
                size={50}
                className="text-purple-600"
              />

              <h3 className="font-bold text-xl mt-4">
                Smart Reporting
              </h3>

              <p className="text-slate-600 mt-3">
                Daily, weekly and monthly reports
                generated automatically.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* Footer */}

      <footer className="bg-slate-900 text-white py-10">
        <div className="max-w-7xl mx-auto px-6 text-center">

          <h2 className="text-2xl font-bold">
            SupplyNet Ltd
          </h2>

          <p className="text-slate-400 mt-2">
            Supply Chain Management System
          </p>

          <p className="text-slate-500 mt-6">
            © 2026 All Rights Reserved.
          </p>

        </div>
      </footer>

    </div>
  );
}

export default Home;