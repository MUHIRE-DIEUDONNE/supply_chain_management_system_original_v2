import { useEffect, useState } from "react";
import api from "../services/api";
import Navbar from "./Navbar";

import {
  Plus,
  Pencil,
  Trash2,
  Search,
  Truck,
  X,
} from "lucide-react";

function Shipments() {
  const [shipments, setShipments] = useState([]);
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(false);

  const [form, setForm] = useState({
    shipmentNumber: "",
    supplierCode: "",
    shipmentDate: "",
    shipmentStatus: "Pending",
    destination: "",
  });

  const loadData = async () => {
    const res = await api.get("/shipments");
    setShipments(res.data);
  };

  useEffect(() => {
    loadData();
  }, []);

  const saveShipment = async () => {
    try {
      if (editing) {
        await api.put(`/shipments/${form.shipmentNumber}`, form);
      } else {
        await api.post("/shipments", form);
      }

      loadData();
      closeModal();
    } catch (error) {
      console.log(error);
    }
  };

  const deleteShipment = async (id) => {
    if (!window.confirm("Delete Shipment?")) return;
    await api.delete(`/shipments/${id}`);
    loadData();
  };

  const editShipment = (shipment) => {
    setForm(shipment);
    setEditing(true);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditing(false);
    setForm({
      shipmentNumber: "",
      supplierCode: "",
      shipmentDate: "",
      shipmentStatus: "Pending",
      destination: "",
    });
  };

  const filtered = shipments.filter(
    (s) =>
      s.shipmentNumber?.toLowerCase().includes(search.toLowerCase()) ||
      s.destination?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <Navbar />

      <div className="ml-64 p-8">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-3">
            <Truck size={30} />
            <h1 className="text-3xl font-bold">Shipments</h1>
          </div>

          <button
            onClick={() => setShowModal(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg flex gap-2"
          >
            <Plus size={18} />
            Add Shipment
          </button>
        </div>

        <div className="relative mb-5">
          <Search className="absolute left-3 top-3" size={18} />
          <input
            type="text"
            placeholder="Search Shipment..."
            className="border rounded-lg pl-10 p-3 w-full"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="bg-white shadow rounded-lg overflow-auto">
          <table className="w-full">
            <thead className="bg-slate-100">
              <tr>
                <th className="p-3">Number</th>
                <th className="p-3">Supplier</th>
                <th className="p-3">Date</th>
                <th className="p-3">Status</th>
                <th className="p-3">Destination</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filtered.map((s) => (
                <tr key={s.shipmentNumber} className="border-b">
                  <td className="p-3">{s.shipmentNumber}</td>
                  <td className="p-3">{s.supplierCode}</td>
                  <td className="p-3">{s.shipmentDate?.substring(0, 10)}</td>
                  <td className="p-3">{s.shipmentStatus}</td>
                  <td className="p-3">{s.destination}</td>
                  <td className="p-3 flex gap-2">
                    <button
                      onClick={() => editShipment(s)}
                      className="bg-yellow-500 text-white p-2 rounded"
                    >
                      <Pencil size={16} />
                    </button>
                    <button
                      onClick={() => deleteShipment(s.shipmentNumber)}
                      className="bg-red-600 text-white p-2 rounded"
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {showModal && (
          <div className="fixed inset-0 bg-black/50 flex justify-center items-center">
            <div className="bg-white w-full max-w-lg rounded-xl p-6">
              <div className="flex justify-between mb-4">
                <h2 className="text-2xl font-bold">
                  {editing ? "Edit Shipment" : "Add Shipment"}
                </h2>
                <button onClick={closeModal}>
                  <X />
                </button>
              </div>

              <div className="space-y-3">
                <input
                  className="border p-3 rounded w-full"
                  placeholder="Shipment Number"
                  value={form.shipmentNumber}
                  disabled={editing}
                  onChange={(e) =>
                    setForm({ ...form, shipmentNumber: e.target.value })
                  }
                />

                <input
                  className="border p-3 rounded w-full"
                  placeholder="Supplier Code"
                  value={form.supplierCode}
                  onChange={(e) =>
                    setForm({ ...form, supplierCode: e.target.value })
                  }
                />

                <input
                  type="date"
                  className="border p-3 rounded w-full"
                  value={form.shipmentDate}
                  onChange={(e) =>
                    setForm({ ...form, shipmentDate: e.target.value })
                  }
                />

                <select
                  className="border p-3 rounded w-full"
                  value={form.shipmentStatus}
                  onChange={(e) =>
                    setForm({ ...form, shipmentStatus: e.target.value })
                  }
                >
                  <option>Pending</option>
                  <option>In Transit</option>
                  <option>Delivered</option>
                </select>

                <input
                  className="border p-3 rounded w-full"
                  placeholder="Destination"
                  value={form.destination}
                  onChange={(e) =>
                    setForm({ ...form, destination: e.target.value })
                  }
                />

                <button
                  onClick={saveShipment}
                  className="bg-blue-600 text-white w-full p-3 rounded"
                >
                  Save Shipment
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default Shipments;