import { useEffect, useState } from "react";
import api from "../services/api";
import Navbar from "./Navbar";

import {
  Plus,
  Pencil,
  Trash2,
  Search,
  Users,
  X,
} from "lucide-react";

function Suppliers() {
  const [suppliers, setSuppliers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(false);

  const [form, setForm] = useState({
    supplierCode: "",
    supplierName: "",
    telephone: "",
    address: "",
    email: "",
  });

  /* ==========================
     LOAD DATA (FIXED)
  ========================== */
  const loadData = async () => {
    try {
      setLoading(true);

      const res = await api.get("/suppliers");

      setSuppliers(res.data);
    } catch (error) {
      console.log("Load suppliers error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  /* ==========================
     SAVE (CREATE / UPDATE FIXED)
  ========================== */
  const saveSupplier = async () => {
    try {
      if (
        !form.supplierCode ||
        !form.supplierName ||
        !form.telephone
      ) {
        alert("Please fill required fields");
        return;
      }

      if (editing) {
        await api.put(
          `/suppliers/${form.supplierCode}`,
          {
            supplierName: form.supplierName,
            telephone: form.telephone,
            address: form.address,
            email: form.email,
          }
        );
      } else {
        await api.post("/suppliers", form);
      }

      loadData();
      closeModal();
    } catch (error) {
      console.log("Save supplier error:", error);
    }
  };

  /* ==========================
     DELETE
  ========================== */
  const deleteSupplier = async (id) => {
    if (!window.confirm("Delete this supplier?")) return;

    try {
      await api.delete(`/suppliers/${id}`);
      loadData();
    } catch (error) {
      console.log("Delete error:", error);
    }
  };

  /* ==========================
     EDIT
  ========================== */
  const editSupplier = (supplier) => {
    setForm({
      supplierCode: supplier.supplierCode,
      supplierName: supplier.supplierName,
      telephone: supplier.telephone,
      address: supplier.address,
      email: supplier.email,
    });

    setEditing(true);
    setShowModal(true);
  };

  /* ==========================
     CLOSE MODAL
  ========================== */
  const closeModal = () => {
    setShowModal(false);
    setEditing(false);

    setForm({
      supplierCode: "",
      supplierName: "",
      telephone: "",
      address: "",
      email: "",
    });
  };

  /* ==========================
     SEARCH FILTER
  ========================== */
  const filteredSuppliers = suppliers.filter((supplier) =>
    [supplier.supplierName, supplier.supplierCode, supplier.email]
      .join(" ")
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <>
      <Navbar />

      <div className="ml-64 p-8 bg-gray-50 min-h-screen">

        {/* HEADER */}
        <div className="flex justify-between items-center mb-6">

          <div className="flex items-center gap-3">
            <Users size={30} />
            <h1 className="text-3xl font-bold">Suppliers</h1>
          </div>

          <button
            onClick={() => setShowModal(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-3 rounded-lg flex items-center gap-2"
          >
            <Plus size={18} />
            Add Supplier
          </button>

        </div>

        {/* SEARCH */}
        <div className="relative mb-6">
          <Search
            size={18}
            className="absolute left-3 top-4 text-gray-400"
          />

          <input
            type="text"
            placeholder="Search suppliers..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border rounded-lg pl-10 p-3"
          />
        </div>

        {/* TABLE */}
        <div className="bg-white rounded-xl shadow overflow-auto">

          {loading ? (
            <div className="p-6 text-center">Loading...</div>
          ) : (
            <table className="w-full">

              <thead className="bg-slate-100">
                <tr>
                  <th className="p-4">Code</th>
                  <th className="p-4">Name</th>
                  <th className="p-4">Phone</th>
                  <th className="p-4">Address</th>
                  <th className="p-4">Email</th>
                  <th className="p-4">Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredSuppliers.map((supplier) => (
                  <tr
                    key={supplier.supplierCode}
                    className="border-b hover:bg-gray-50"
                  >
                    <td className="p-4">{supplier.supplierCode}</td>
                    <td className="p-4">{supplier.supplierName}</td>
                    <td className="p-4">{supplier.telephone}</td>
                    <td className="p-4">{supplier.address}</td>
                    <td className="p-4">{supplier.email}</td>

                    <td className="p-4 flex gap-2">

                      <button
                        onClick={() => editSupplier(supplier)}
                        className="bg-yellow-500 text-white p-2 rounded"
                      >
                        <Pencil size={16} />
                      </button>

                      <button
                        onClick={() => deleteSupplier(supplier.supplierCode)}
                        className="bg-red-600 text-white p-2 rounded"
                      >
                        <Trash2 size={16} />
                      </button>

                    </td>
                  </tr>
                ))}
              </tbody>

            </table>
          )}

        </div>

        {/* MODAL */}
        {showModal && (
          <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">

            <div className="bg-white rounded-xl p-6 w-full max-w-lg">

              <div className="flex justify-between items-center mb-4">

                <h2 className="text-2xl font-bold">
                  {editing ? "Edit Supplier" : "Add Supplier"}
                </h2>

                <button onClick={closeModal}>
                  <X />
                </button>

              </div>

              <div className="space-y-3">

                <input
                  type="text"
                  placeholder="Supplier Code"
                  className="border p-3 rounded w-full"
                  value={form.supplierCode}
                  disabled={editing}
                  onChange={(e) =>
                    setForm({ ...form, supplierCode: e.target.value })
                  }
                />

                <input
                  type="text"
                  placeholder="Supplier Name"
                  className="border p-3 rounded w-full"
                  value={form.supplierName}
                  onChange={(e) =>
                    setForm({ ...form, supplierName: e.target.value })
                  }
                />

                <input
                  type="text"
                  placeholder="Telephone"
                  className="border p-3 rounded w-full"
                  value={form.telephone}
                  onChange={(e) =>
                    setForm({ ...form, telephone: e.target.value })
                  }
                />

                <input
                  type="text"
                  placeholder="Address"
                  className="border p-3 rounded w-full"
                  value={form.address}
                  onChange={(e) =>
                    setForm({ ...form, address: e.target.value })
                  }
                />

                <input
                  type="email"
                  placeholder="Email"
                  className="border p-3 rounded w-full"
                  value={form.email}
                  onChange={(e) =>
                    setForm({ ...form, email: e.target.value })
                  }
                />

                <button
                  onClick={saveSupplier}
                  className="bg-blue-600 text-white w-full p-3 rounded-lg"
                >
                  Save Supplier
                </button>

              </div>

            </div>

          </div>
        )}

      </div>
    </>
  );
}

export default Suppliers;