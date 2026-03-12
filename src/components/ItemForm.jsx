import React, { useState, useEffect } from "react";
import api from "../api/api";
import { isAdminAuthenticated } from "../utils/AdminAuth";
import AdminPasswordModal from "./AdminPasswordModal";

export default function ItemForm({
  setShowItemForm,
  selectedCategory,
  setItems,
  fetchItems,
  editingItem,
  setShowEditItem,
}) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");
  const [saving, setSaving] = useState(false);
  const [showAdminAuth, setShowAdminAuth] = useState(false);
  const [pendingAction, setPendingAction] = useState(null);

  useEffect(() => {
    if (editingItem) {
      setName(editingItem.name);
      setDescription(editingItem.description);
      setPrice(editingItem.price);
      setQuantity(editingItem.quantity);
    }
  }, [editingItem]);

  const submitHandler = async (e) => {
    e.preventDefault();

    const action = async () => {
      if (!name || !price || !quantity) {
        alert("Please fill all required fields");
        return;
      }

      if (price < 0 || quantity < 0) {
        alert("Values must be positive");
        return;
      }

      const newItem = {
        name,
        description,
        price: Number(price),
        quantity: Number(quantity),
        categoryId: editingItem ? editingItem.category_id : selectedCategory,
      };

      try {
        setSaving(true);

        if (editingItem) {
          await api.patch(`/items/${editingItem.id}`, newItem);
        } else {
          await api.post(`/items`, newItem);
        }

        fetchItems();
      } catch (err) {
        console.error(err);
        alert("Save failed");
      } finally {
        setSaving(false);
        setShowItemForm(false);
        setShowEditItem(false);
      }
    };

    if (isAdminAuthenticated()) {
      action();
    } else {
      setPendingAction(() => action);
      setShowAdminAuth(true);
    }
  };

  return (
    <div className="w-screen h-screen fixed left-0 top-0 z-50 flex justify-center items-center bg-black/30 backdrop-blur-sm">
      <div className="bg-white w-[420px] rounded-2xl shadow-xl p-8">
        <div className="text-xl font-semibold text-gray-800 mb-6">
          {editingItem ? "Edit Item" : "Add Item"}
        </div>

        <form className="flex flex-col gap-4" onSubmit={submitHandler}>
          <input
            type="text"
            placeholder="Item name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="border border-gray-200 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <input
            type="text"
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="border border-gray-200 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <input
            type="number"
            placeholder="Price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="border border-gray-200 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <input
            type="number"
            placeholder="Quantity"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            className="border border-gray-200 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <div className="flex gap-3 mt-4">
            <button
              disabled={saving}
              className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg w-full transition disabled:opacity-50"
              type="submit"
            >
              {saving ? "Saving..." : editingItem ? "Save Changes" : "Add Item"}
            </button>

            <button
              className="bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-lg w-full transition"
              type="reset"
              onClick={() => {
                setShowItemForm(false);
                setShowEditItem(false);
              }}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
      {showAdminAuth && (
        <AdminPasswordModal
          onSuccess={() => {
            setShowAdminAuth(false);
            pendingAction();
          }}
          onCancel={() => setShowAdminAuth(false)}
        />
      )}
    </div>
  );
}
