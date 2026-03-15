import React, { useState } from "react";
import api from "../api/api";
import { PencilIcon, TrashIcon } from "@heroicons/react/24/outline";
import AdminPasswordModal from "./AdminPasswordModal";

export default function ItemsTable({
  items,
  loading,
  selectedCategory,
  setShowItemForm,
  fetchItems,
  setEditingItem,
  setShowEditItem,
  setSearch,
  search,
  page,
  setPage,
  totalPages,
}) {
  const [showAdminAuth, setShowAdminAuth] = useState(false);
  const [pendingDelete, setPendingDelete] = useState(null);

  const handleDelete = async (id) => {
    const isAdmin = sessionStorage.getItem("admin-auth");

    if (isAdmin) {
      await api.delete(`/items/${id}`);
      fetchItems();
      return;
    }

    setPendingDelete(id);
    setShowAdminAuth(true);
  };

  const confirmDelete = async (password) => {
    if (password !== import.meta.env.VITE_ADMIN_PASSWORD) {
      alert("Incorrect admin password");
      return;
    }

    sessionStorage.setItem("admin-auth", "true");

    try {
      await api.delete(`/items/${pendingDelete}`);
      fetchItems();
    } catch (err) {
      console.error("Failed to delete item", err);
      alert("Delete failed");
    }

    setShowAdminAuth(false);
    setPendingDelete(null);
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setShowEditItem(true);
  };

  return (
    <div className="bg-white min-h-[45vh] rounded-2xl py-6 px-6 shadow-sm border border-gray-100 flex flex-col">
      <div className="flex justify-between items-center mb-4">
        <input
          type="text"
          placeholder="Search items..."
          onChange={(e) => setSearch(e.target.value)}
          value={search}
          className="bg-gray-50 border border-gray-200 px-4 py-2 rounded-xl w-[250px] focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        {selectedCategory && (
          <button
            onClick={() => setShowItemForm(true)}
            className="bg-black text-white px-4 py-2 rounded-xl hover:bg-gray-700 transition"
          >
            + Add Item
          </button>
        )}
      </div>

      <div className=" flex-grow">
        <table className="w-full">
          <thead className="border-b border-gray-200">
            <tr className="text-sm text-gray-600">
              <th className="text-start px-6 py-3 w-[40%]">Name</th>
              <th className="text-start px-6 py-3 w-[20%]">Price</th>
              <th className="text-start px-6 py-3 w-[20%]">Quantity</th>
              <th className="text-start px-6 py-3 w-[20%]">Actions</th>
            </tr>
          </thead>

          <tbody>
            {loading && (
              <tr>
                <td colSpan="4" className="text-center py-6 text-gray-400">
                  Loading items, takes 10-30 seconds...
                </td>
              </tr>
            )}

            {!loading && items.length === 0 && (
              <tr>
                <td colSpan="4" className="text-center py-6 text-gray-400">
                  No items found
                </td>
              </tr>
            )}

            {!loading &&
              items.map((item) => (
                <tr
                  key={item.id}
                  className="border-b border-gray-100 hover:bg-gray-50 transition"
                >
                  <td className="px-6 py-3 w-[40%] font-medium text-gray-700">
                    {item.name}
                  </td>

                  <td className="px-6 py-3 w-[20%] text-gray-600">
                    ₹{item.price.toLocaleString("en-IN")}
                  </td>

                  <td className="px-6 py-3 w-[20%] text-gray-600">
                    {item.quantity.toLocaleString("en-IN")}
                  </td>

                  <td className="px-6 py-3 w-[20%] flex gap-3">
                    <button
                      onClick={() => handleEdit(item)}
                      className="p-1 rounded hover:bg-gray-200 transition"
                    >
                      <PencilIcon className="w-5 h-5 text-gray-600" />
                    </button>

                    <button
                      onClick={() => handleDelete(item.id)}
                      className="p-1 rounded hover:bg-red-100 transition"
                    >
                      <TrashIcon className="w-5 h-5 text-red-500" />
                    </button>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>

      <div className="flex gap-2 justify-center mt-4">
        <button
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
          className="px-3 py-1 rounded-lg border border-gray-200 hover:bg-gray-100 disabled:opacity-40"
        >
          Previous
        </button>

        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i}
            className={`px-3 py-1 rounded-lg border ${
              page === i + 1
                ? "bg-black text-white border-black"
                : "border-gray-200 hover:bg-gray-100"
            }`}
            onClick={() => setPage(i + 1)}
          >
            {i + 1}
          </button>
        ))}

        <button
          disabled={page === totalPages}
          onClick={() => setPage(page + 1)}
          className="px-3 py-1 rounded-lg border border-gray-200 hover:bg-gray-100 disabled:opacity-40"
        >
          Next
        </button>
      </div>

      {showAdminAuth && (
        <AdminPasswordModal
          onConfirm={confirmDelete}
          onCancel={() => setShowAdminAuth(false)}
        />
      )}
    </div>
  );
}
