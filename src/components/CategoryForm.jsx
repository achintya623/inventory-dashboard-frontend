import React, { useState, useEffect } from "react";
import api from "../api/api";
import AdminPasswordModal from "./AdminPasswordModal";
import { isAdminAuthenticated } from "../utils/AdminAuth";

export default function CategoryForm({
  setEditingCategory,
  setShowCategoryForm,
  fetchCategories,
  editingCategory,
}) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [saving, setSaving] = useState(false);

  const [showAdminAuth, setShowAdminAuth] = useState(false);
  const [pendingAction, setPendingAction] = useState(null);

  useEffect(() => {
    if (editingCategory) {
      setName(editingCategory.name);
      setDescription(editingCategory.description);
    }
  }, [editingCategory]);

  const submitHandler = async (e) => {
    e.preventDefault();

    const action = async () => {
      if (!name) {
        alert("Category name is required");
        return;
      }

      const newCat = {
        name,
        description,
      };

      try {
        setSaving(true);

        if (editingCategory) {
          await api.patch(`/categories/${editingCategory.id}`, newCat);
        } else {
          await api.post("/categories", newCat);
        }

        setName("");
        setDescription("");

        fetchCategories();
      } catch (err) {
        console.error("Failed to save category", err);
        alert("Save failed");
      } finally {
        setSaving(false);
        setShowCategoryForm(false);
        setEditingCategory(null);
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
          {editingCategory ? "Edit Category" : "Add Category"}
        </div>

        <form className="flex flex-col gap-4" onSubmit={submitHandler}>
          <input
            type="text"
            placeholder="Category name"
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

          <div className="flex gap-3 mt-4">
            <button
              disabled={saving}
              className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg w-full transition disabled:opacity-50"
              type="submit"
            >
              {saving
                ? "Saving..."
                : editingCategory
                  ? "Save Changes"
                  : "Add Category"}
            </button>

            <button
              className="bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-lg w-full transition"
              type="reset"
              onClick={() => {
                setShowCategoryForm(false);
                setEditingCategory(null);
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
