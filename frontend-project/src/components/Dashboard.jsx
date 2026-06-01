import { useEffect, useState } from "react";
import api from "../services/api";
import Navbar from "./Navbar";

import {
  Users,
  Truck,
  Package,
  UserCircle,
  TrendingUp,
  Warehouse,
} from "lucide-react";

function Dashboard() {
  const [data, setData] = useState({
    suppliers: 0,
    shipments: 0,
    deliveries: 0,
    users: 0,
  });

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      const res = await api.get("/dashboard");
      setData(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const total =
    Number(data.suppliers || 0) +
    Number(data.shipments || 0) +
    Number(data.deliveries || 0);

  return (
    <>
      <Navbar />

      <div className="lg:ml-72 pt-20 lg:pt-8 p-4 md:p-6 lg:p-8 min-h-screen bg-slate-100">

        {/* Header */}

        <div className="bg-gradient-to-r from-blue-700 to-cyan-600 text-white rounded-3xl p-8 shadow-lg mb-8">

          <div className="flex flex-col md:flex-row justify-between items-center gap-5">

            <div>
              <h1 className="text-4xl font-bold">
                Welcome to SCMS
              </h1>

              <p className="mt-3 text-blue-100">
                Manage suppliers, shipments,
                deliveries and reports from one
                dashboard.
              </p>
            </div>

            <Warehouse size={80} />
          </div>

        </div>

        {/* Statistics */}

        <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-6">

          <div className="bg-white rounded-2xl shadow-lg p-6">

            <div className="flex justify-between">

              <div>
                <p className="text-slate-500">
                  Suppliers
                </p>

                <h2 className="text-4xl font-bold mt-2">
                  {data.suppliers}
                </h2>
              </div>

              <Users
                size={45}
                className="text-blue-600"
              />

            </div>

          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6">

            <div className="flex justify-between">

              <div>
                <p className="text-slate-500">
                  Shipments
                </p>

                <h2 className="text-4xl font-bold mt-2">
                  {data.shipments}
                </h2>
              </div>

              <Truck
                size={45}
                className="text-green-600"
              />

            </div>

          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6">

            <div className="flex justify-between">

              <div>
                <p className="text-slate-500">
                  Deliveries
                </p>

                <h2 className="text-4xl font-bold mt-2">
                  {data.deliveries}
                </h2>
              </div>

              <Package
                size={45}
                className="text-orange-600"
              />

            </div>

          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6">

            <div className="flex justify-between">

              <div>
                <p className="text-slate-500">
                  Users
                </p>

                <h2 className="text-4xl font-bold mt-2">
                  {data.users}
                </h2>
              </div>

              <UserCircle
                size={45}
                className="text-purple-600"
              />

            </div>

          </div>

        </div>

        {/* Overview */}

        <div className="grid lg:grid-cols-2 gap-6 mt-8">

          <div className="bg-white rounded-2xl shadow-lg p-6">

            <h2 className="text-xl font-bold mb-5">
              System Overview
            </h2>

            <div className="space-y-4">

              <div>
                <div className="flex justify-between mb-1">
                  <span>Suppliers</span>
                  <span>{data.suppliers}</span>
                </div>

                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className="bg-blue-600 h-3 rounded-full"
                    style={{
                      width: `${
                        total
                          ? (data.suppliers /
                              total) *
                            100
                          : 0
                      }%`,
                    }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-1">
                  <span>Shipments</span>
                  <span>{data.shipments}</span>
                </div>

                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className="bg-green-600 h-3 rounded-full"
                    style={{
                      width: `${
                        total
                          ? (data.shipments /
                              total) *
                            100
                          : 0
                      }%`,
                    }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-1">
                  <span>Deliveries</span>
                  <span>{data.deliveries}</span>
                </div>

                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className="bg-orange-600 h-3 rounded-full"
                    style={{
                      width: `${
                        total
                          ? (data.deliveries /
                              total) *
                            100
                          : 0
                      }%`,
                    }}
                  />
                </div>
              </div>

            </div>

          </div>

          {/* Activity */}

          <div className="bg-white rounded-2xl shadow-lg p-6">

            <div className="flex items-center gap-3 mb-5">

              <TrendingUp className="text-green-600" />

              <h2 className="text-xl font-bold">
                Recent Activity
              </h2>

            </div>

            <div className="space-y-4">

              <div className="border-l-4 border-blue-600 pl-4">
                Supplier records managed successfully.
              </div>

              <div className="border-l-4 border-green-600 pl-4">
                Shipment tracking active.
              </div>

              <div className="border-l-4 border-orange-600 pl-4">
                Delivery information updated.
              </div>

              <div className="border-l-4 border-purple-600 pl-4">
                Reports available for export.
              </div>

            </div>

          </div>

        </div>

      </div>
    </>
  );
}

export default Dashboard;