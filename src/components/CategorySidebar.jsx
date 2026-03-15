import { useEffect } from "react";
import api from "../api/api";
import { PencilIcon, TrashIcon } from "@heroicons/react/24/outline";
import { useConfirm } from "../context/ConfirmContext";

export default function CategorySidebar({
  selectedCategory,
  setSelectedCategory,
  setEditingCategory,
  setShowCategoryForm,
  categories,
  setCategories,
  fetchCategories,
}) {
  useEffect(() => {
    fetchCategories();
  }, []);

  const confirm = useConfirm();

  const handleDelete = async (id) => {
    const confirmed = await confirm(
      "Are you sure you want to delete this category and its items?",
    );

    if (!confirmed) return;

    await api.delete(`/categories/${id}`);
    fetchCategories();
  };

  return (
    <div className="flex flex-col gap-6 h-full">
      <div className="flex justify-between items-center">
        <div className="text-lg font-semibold text-gray-800">Categories</div>

        <button
          onClick={() => setShowCategoryForm(true)}
          className="text-sm px-3 py-1 bg-black border-black border text-white rounded-lg hover:bg-gray-800 transition font-medium"
        >
          + Add
        </button>
      </div>

      <div className="flex flex-col gap-1 overflow-y-auto">
        <div
          onClick={() => setSelectedCategory(null)}
          className={`flex justify-between items-center px-3 py-2 rounded-lg cursor-pointer transition group
            ${
              selectedCategory === null
                ? "bg-gray-300 text-black font-semibold"
                : "hover:bg-gray-200 font-semibold text-gray-700"
            }`}
        >
          <span>All</span>
        </div>

        {categories.map((item) => (
          <div
            key={item.id}
            onClick={() => setSelectedCategory(item.id)}
            className={`flex justify-between items-center px-3 py-2 rounded-lg cursor-pointer transition group
              ${
                selectedCategory === item.id
                  ? "bg-gray-300 text-black font-semibold"
                  : "hover:bg-gray-200 text-gray-700 font-semibold"
              }`}
          >
            <span className="truncate">{item.name}</span>

            <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setEditingCategory(item);
                  setShowCategoryForm(true);
                }}
                className="p-1 rounded hover:bg-gray-200"
              >
                <PencilIcon className="w-4 h-4 text-gray-600" />
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleDelete(item.id);
                }}
                className="p-1 rounded hover:bg-red-100"
              >
                <TrashIcon className="w-4 h-4 text-red-500" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
