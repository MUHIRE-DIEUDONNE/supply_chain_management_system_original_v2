import { useEffect, useState } from "react";
import api from "../services/api";
import Navbar from "./Navbar";

import {
  Plus,
  Pencil,
  Trash2,
  Search,
  Package,
  X,
} from "lucide-react";

function Deliveries() {
  const [deliveries, setDeliveries] = useState([]);
  const [search, setSearch] = useState("");

  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(false);

  const [form, setForm] = useState({
    deliveryCode: "",
    shipmentNumber: "",
    deliveryDate: "",
    quantityDelivered: "",
    deliveryStatus: "Pending",
  });

  const loadData = async () => {
    const res = await api.get("/deliveries");
    setDeliveries(res.data);
  };

  useEffect(() => {
    loadData();
  }, []);

  const saveDelivery = async () => {
    if (editing) {
      await api.put(
        `/deliveries/${form.deliveryCode}`,
        form
      );
    } else {
      await api.post("/deliveries", form);
    }

    loadData();
    closeModal();
  };

  const deleteDelivery = async (id) => {
    if (!window.confirm("Delete Delivery?")) return;

    await api.delete(`/deliveries/${id}`);
    loadData();
  };

  const editDelivery = (delivery) => {
    setForm(delivery);
    setEditing(true);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditing(false);

    setForm({
      deliveryCode: "",
      shipmentNumber: "",
      deliveryDate: "",
      quantityDelivered: "",
      deliveryStatus: "Pending",
    });
  };

  const filtered = deliveries.filter(
    (d) =>
      d.deliveryCode
        ?.toLowerCase()
        .includes(search.toLowerCase()) ||
      d.shipmentNumber
        ?.toLowerCase()
        .includes(search.toLowerCase())
  );

  return (
    <>
      <Navbar />

      <div className="ml-64 p-8">

        <div className="flex justify-between mb-6">

          <div className="flex items-center gap-3">
            <Package size={30}/>
            <h1 className="text-3xl font-bold">
              Deliveries
            </h1>
          </div>

          <button
            onClick={() =>
              setShowModal(true)
            }
            className="bg-green-600 text-white px-4 py-2 rounded flex gap-2"
          >
            <Plus size={18}/>
            Add Delivery
          </button>

        </div>

        <div className="relative mb-5">
          <Search
            className="absolute left-3 top-3"
            size={18}
          />

          <input
            className="border rounded-lg pl-10 p-3 w-full"
            placeholder="Search Delivery..."
            value={search}
            onChange={(e)=>
              setSearch(e.target.value)
            }
          />
        </div>

        <div className="bg-white shadow rounded-lg overflow-auto">

          <table className="w-full">

            <thead className="bg-slate-100">
              <tr>
                <th className="p-3">Code</th>
                <th className="p-3">Shipment</th>
                <th className="p-3">Date</th>
                <th className="p-3">Quantity</th>
                <th className="p-3">Status</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>

            <tbody>

              {filtered.map((d)=>(
                <tr
                  key={d.deliveryCode}
                  className="border-b"
                >
                  <td className="p-3">
                    {d.deliveryCode}
                  </td>

                  <td className="p-3">
                    {d.shipmentNumber}
                  </td>

                  <td className="p-3">
                    {d.deliveryDate?.substring(0,10)}
                  </td>

                  <td className="p-3">
                    {d.quantityDelivered}
                  </td>

                  <td className="p-3">
                    {d.deliveryStatus}
                  </td>

                  <td className="p-3 flex gap-2">

                    <button
                      onClick={() =>
                        editDelivery(d)
                      }
                      className="bg-yellow-500 text-white p-2 rounded"
                    >
                      <Pencil size={16}/>
                    </button>

                    <button
                      onClick={() =>
                        deleteDelivery(
                          d.deliveryCode
                        )
                      }
                      className="bg-red-600 text-white p-2 rounded"
                    >
                      <Trash2 size={16}/>
                    </button>

                  </td>
                </tr>
              ))}

            </tbody>

          </table>

        </div>

        {showModal && (
          <div className="fixed inset-0 bg-black/50 flex justify-center items-center">

            <div className="bg-white p-6 rounded-xl w-full max-w-lg">

              <div className="flex justify-between mb-4">
                <h2 className="text-2xl font-bold">
                  {editing
                    ? "Edit Delivery"
                    : "Add Delivery"}
                </h2>

                <button onClick={closeModal}>
                  <X />
                </button>
              </div>

              <div className="space-y-3">

                <input
                  className="border p-3 rounded w-full"
                  placeholder="Delivery Code"
                  disabled={editing}
                  value={form.deliveryCode}
                  onChange={(e)=>
                    setForm({
                      ...form,
                      deliveryCode:e.target.value
                    })
                  }
                />

                <input
                  className="border p-3 rounded w-full"
                  placeholder="Shipment Number"
                  value={form.shipmentNumber}
                  onChange={(e)=>
                    setForm({
                      ...form,
                      shipmentNumber:e.target.value
                    })
                  }
                />

                <input
                  type="date"
                  className="border p-3 rounded w-full"
                  value={form.deliveryDate}
                  onChange={(e)=>
                    setForm({
                      ...form,
                      deliveryDate:e.target.value
                    })
                  }
                />

                <input
                  type="number"
                  className="border p-3 rounded w-full"
                  placeholder="Quantity"
                  value={form.quantityDelivered}
                  onChange={(e)=>
                    setForm({
                      ...form,
                      quantityDelivered:e.target.value
                    })
                  }
                />

                <select
                  className="border p-3 rounded w-full"
                  value={form.deliveryStatus}
                  onChange={(e)=>
                    setForm({
                      ...form,
                      deliveryStatus:e.target.value
                    })
                  }
                >
                  <option>Pending</option>
                  <option>Delivered</option>
                  <option>Returned</option>
                </select>

                <button
                  onClick={saveDelivery}
                  className="bg-green-600 text-white p-3 rounded w-full"
                >
                  Save Delivery
                </button>

              </div>

            </div>

          </div>
        )}

      </div>
    </>
  );
}

export default Deliveries;