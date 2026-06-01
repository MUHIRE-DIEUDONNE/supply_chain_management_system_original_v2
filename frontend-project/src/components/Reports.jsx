import { useEffect, useState } from "react";
import Navbar from "./Navbar";
import api from "../services/api";

import {
  Search,
  FileDown,
  FileSpreadsheet,
  Users,
  Truck,
  Package,
} from "lucide-react";

import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import * as XLSX from "xlsx";

const PERIODS = ["all", "daily", "weekly", "monthly"];

function Reports() {
  // --- Suppliers ---
  const [suppliers, setSuppliers] = useState([]);
  const [supplierSearch, setSupplierSearch] = useState("");
  const [supplierPeriod, setSupplierPeriod] = useState("all");

  // --- Shipments ---
  const [shipments, setShipments] = useState([]);
  const [shipmentSearch, setShipmentSearch] = useState("");
  const [shipmentPeriod, setShipmentPeriod] = useState("all");

  // --- Deliveries ---
  const [deliveries, setDeliveries] = useState([]);
  const [deliverySearch, setDeliverySearch] = useState("");
  const [deliveryPeriod, setDeliveryPeriod] = useState("all");

  useEffect(() => {
    fetchSuppliers();
  }, [supplierSearch, supplierPeriod]);

  useEffect(() => {
    fetchShipments();
  }, [shipmentSearch, shipmentPeriod]);

  useEffect(() => {
    fetchDeliveries();
  }, [deliverySearch, deliveryPeriod]);

  const fetchSuppliers = async () => {
    const res = await api.get("/reports/suppliers", {
      params: {
        search: supplierSearch,
        period: supplierPeriod === "all" ? undefined : supplierPeriod,
      },
    });
    setSuppliers(res.data);
  };

  const fetchShipments = async () => {
    const res = await api.get("/reports/shipments", {
      params: {
        search: shipmentSearch,
        period: shipmentPeriod === "all" ? undefined : shipmentPeriod,
      },
    });
    setShipments(res.data);
  };

  const fetchDeliveries = async () => {
    const res = await api.get("/reports/deliveries", {
      params: {
        search: deliverySearch,
        period: deliveryPeriod === "all" ? undefined : deliveryPeriod,
      },
    });
    setDeliveries(res.data);
  };

  // --- Export PDF ---
  const exportPDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text("SCMS Full Report", 14, 15);

    doc.setFontSize(13);
    doc.text("Suppliers", 14, 28);
    autoTable(doc, {
      startY: 32,
      head: [["Code", "Name", "Telephone", "Address", "Email"]],
      body: suppliers.map((s) => [
        s.supplierCode,
        s.supplierName,
        s.telephone,
        s.address,
        s.email,
      ]),
    });

    doc.text("Shipments", 14, doc.lastAutoTable.finalY + 10);
    autoTable(doc, {
      startY: doc.lastAutoTable.finalY + 14,
      head: [["Number", "Supplier", "Date", "Status", "Destination"]],
      body: shipments.map((s) => [
        s.shipmentNumber,
        s.supplierCode,
        s.shipmentDate?.substring(0, 10),
        s.shipmentStatus,
        s.destination,
      ]),
    });

    doc.text("Deliveries", 14, doc.lastAutoTable.finalY + 10);
    autoTable(doc, {
      startY: doc.lastAutoTable.finalY + 14,
      head: [["Code", "Shipment", "Date", "Quantity", "Status"]],
      body: deliveries.map((d) => [
        d.deliveryCode,
        d.shipmentNumber,
        d.deliveryDate?.substring(0, 10),
        d.quantityDelivered,
        d.deliveryStatus,
      ]),
    });

    doc.save("SCMS_Full_Report.pdf");
  };

  // --- Export Excel ---
  const exportExcel = () => {
    const wb = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(
      wb,
      XLSX.utils.json_to_sheet(
        suppliers.map((s) => ({
          Code: s.supplierCode,
          Name: s.supplierName,
          Telephone: s.telephone,
          Address: s.address,
          Email: s.email,
        }))
      ),
      "Suppliers"
    );

    XLSX.utils.book_append_sheet(
      wb,
      XLSX.utils.json_to_sheet(
        shipments.map((s) => ({
          Number: s.shipmentNumber,
          Supplier: s.supplierCode,
          Date: s.shipmentDate?.substring(0, 10),
          Status: s.shipmentStatus,
          Destination: s.destination,
        }))
      ),
      "Shipments"
    );

    XLSX.utils.book_append_sheet(
      wb,
      XLSX.utils.json_to_sheet(
        deliveries.map((d) => ({
          Code: d.deliveryCode,
          Shipment: d.shipmentNumber,
          Date: d.deliveryDate?.substring(0, 10),
          Quantity: d.quantityDelivered,
          Status: d.deliveryStatus,
        }))
      ),
      "Deliveries"
    );

    XLSX.writeFile(wb, "SCMS_Full_Report.xlsx");
  };

  // --- Reusable period selector ---
  const PeriodTabs = ({ value, onChange }) => (
    <div className="flex gap-1">
      {PERIODS.map((p) => (
        <button
          key={p}
          onClick={() => onChange(p)}
          className={`px-3 py-1 rounded-full text-sm capitalize font-medium transition-colors ${
            value === p
              ? "bg-blue-600 text-white"
              : "bg-slate-200 text-slate-600 hover:bg-slate-300"
          }`}
        >
          {p}
        </button>
      ))}
    </div>
  );

  return (
    <>
      <Navbar />

      <div className="ml-64 min-h-screen bg-slate-100 p-8">

        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold">Reports</h1>
          <div className="flex gap-3">
            <button
              onClick={exportPDF}
              className="bg-red-600 text-white px-4 py-2 rounded-lg flex items-center gap-2"
            >
              <FileDown size={18} />
              Export PDF
            </button>
            <button
              onClick={exportExcel}
              className="bg-green-600 text-white px-4 py-2 rounded-lg flex items-center gap-2"
            >
              <FileSpreadsheet size={18} />
              Export Excel
            </button>
          </div>
        </div>

        {/* ===================== SUPPLIERS TABLE ===================== */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
            <div className="flex items-center gap-2">
              <Users size={24} className="text-blue-600" />
              <h2 className="text-2xl font-bold">Suppliers</h2>
              <span className="ml-2 bg-blue-100 text-blue-700 text-sm font-semibold px-2 py-0.5 rounded-full">
                {suppliers.length}
              </span>
            </div>
            <PeriodTabs value={supplierPeriod} onChange={setSupplierPeriod} />
          </div>

          <div className="relative mb-4">
            <Search className="absolute left-3 top-3 text-slate-400" size={16} />
            <input
              className="border rounded-lg pl-9 p-2.5 w-full text-sm"
              placeholder="Search by code, name, email, phone..."
              value={supplierSearch}
              onChange={(e) => setSupplierSearch(e.target.value)}
            />
          </div>

          <div className="overflow-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-100">
                <tr>
                  <th className="p-3 text-left">Code</th>
                  <th className="p-3 text-left">Name</th>
                  <th className="p-3 text-left">Telephone</th>
                  <th className="p-3 text-left">Address</th>
                  <th className="p-3 text-left">Email</th>
                </tr>
              </thead>
              <tbody>
                {suppliers.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="p-4 text-center text-slate-400">
                      No suppliers found
                    </td>
                  </tr>
                ) : (
                  suppliers.map((s) => (
                    <tr key={s.supplierCode} className="border-b hover:bg-slate-50">
                      <td className="p-3">{s.supplierCode}</td>
                      <td className="p-3">{s.supplierName}</td>
                      <td className="p-3">{s.telephone}</td>
                      <td className="p-3">{s.address}</td>
                      <td className="p-3">{s.email}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* ===================== SHIPMENTS TABLE ===================== */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
            <div className="flex items-center gap-2">
              <Truck size={24} className="text-orange-500" />
              <h2 className="text-2xl font-bold">Shipments</h2>
              <span className="ml-2 bg-orange-100 text-orange-700 text-sm font-semibold px-2 py-0.5 rounded-full">
                {shipments.length}
              </span>
            </div>
            <PeriodTabs value={shipmentPeriod} onChange={setShipmentPeriod} />
          </div>

          <div className="relative mb-4">
            <Search className="absolute left-3 top-3 text-slate-400" size={16} />
            <input
              className="border rounded-lg pl-9 p-2.5 w-full text-sm"
              placeholder="Search by number, supplier, destination, status..."
              value={shipmentSearch}
              onChange={(e) => setShipmentSearch(e.target.value)}
            />
          </div>

          <div className="overflow-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-100">
                <tr>
                  <th className="p-3 text-left">Number</th>
                  <th className="p-3 text-left">Supplier</th>
                  <th className="p-3 text-left">Date</th>
                  <th className="p-3 text-left">Status</th>
                  <th className="p-3 text-left">Destination</th>
                </tr>
              </thead>
              <tbody>
                {shipments.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="p-4 text-center text-slate-400">
                      No shipments found
                    </td>
                  </tr>
                ) : (
                  shipments.map((s) => (
                    <tr key={s.shipmentNumber} className="border-b hover:bg-slate-50">
                      <td className="p-3">{s.shipmentNumber}</td>
                      <td className="p-3">{s.supplierCode}</td>
                      <td className="p-3">{s.shipmentDate?.substring(0, 10)}</td>
                      <td className="p-3">
                        <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                          s.shipmentStatus === "Delivered"
                            ? "bg-green-100 text-green-700"
                            : s.shipmentStatus === "In Transit"
                            ? "bg-blue-100 text-blue-700"
                            : "bg-yellow-100 text-yellow-700"
                        }`}>
                          {s.shipmentStatus}
                        </span>
                      </td>
                      <td className="p-3">{s.destination}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* ===================== DELIVERIES TABLE ===================== */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
            <div className="flex items-center gap-2">
              <Package size={24} className="text-green-600" />
              <h2 className="text-2xl font-bold">Deliveries</h2>
              <span className="ml-2 bg-green-100 text-green-700 text-sm font-semibold px-2 py-0.5 rounded-full">
                {deliveries.length}
              </span>
            </div>
            <PeriodTabs value={deliveryPeriod} onChange={setDeliveryPeriod} />
          </div>

          <div className="relative mb-4">
            <Search className="absolute left-3 top-3 text-slate-400" size={16} />
            <input
              className="border rounded-lg pl-9 p-2.5 w-full text-sm"
              placeholder="Search by code, shipment number, status..."
              value={deliverySearch}
              onChange={(e) => setDeliverySearch(e.target.value)}
            />
          </div>

          <div className="overflow-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-100">
                <tr>
                  <th className="p-3 text-left">Code</th>
                  <th className="p-3 text-left">Shipment</th>
                  <th className="p-3 text-left">Date</th>
                  <th className="p-3 text-left">Quantity</th>
                  <th className="p-3 text-left">Status</th>
                </tr>
              </thead>
              <tbody>
                {deliveries.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="p-4 text-center text-slate-400">
                      No deliveries found
                    </td>
                  </tr>
                ) : (
                  deliveries.map((d) => (
                    <tr key={d.deliveryCode} className="border-b hover:bg-slate-50">
                      <td className="p-3">{d.deliveryCode}</td>
                      <td className="p-3">{d.shipmentNumber}</td>
                      <td className="p-3">{d.deliveryDate?.substring(0, 10)}</td>
                      <td className="p-3">{d.quantityDelivered}</td>
                      <td className="p-3">
                        <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                          d.deliveryStatus === "Delivered"
                            ? "bg-green-100 text-green-700"
                            : d.deliveryStatus === "Returned"
                            ? "bg-red-100 text-red-700"
                            : "bg-yellow-100 text-yellow-700"
                        }`}>
                          {d.deliveryStatus}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </>
  );
}

export default Reports;