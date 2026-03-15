import React, { useEffect, useState } from "react";
import CategorySidebar from "../components/CategorySidebar";
import InventoryStats from "../components/InventoryStats";
import ItemsTable from "../components/ItemsTable";
import api from "../api/api";
import Graphs from "../components/Graphs";
import ItemForm from "../components/ItemForm";
import CategoryForm from "../components/CategoryForm";

export default function InventoryPage() {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [items, setItems] = useState([]);
  const [showItemForm, setShowItemForm] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [showEditItem, setShowEditItem] = useState(false);
  const [showCategoryForm, setShowCategoryForm] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const limit = 10;

  async function fetchCategories() {
    try {
      const res = await api.get("/categories");
      setCategories(res.data);
    } catch (err) {
      console.error("Failed to fetch categories", err);
    }
  }

  async function fetchItems() {
    try {
      setLoading(true);
      setError(null);

      if (selectedCategory === null) {
        const res = await api.get(
          `/items?search=${search}&page=${page}&limit=${limit}`,
        );

        setItems(res.data.items);
        setTotalPages(res.data.totalPages);
      } else {
        const res = await api.get(
          `/categories/${selectedCategory}/items?search=${search}&page=${page}&limit=${limit}`,
        );

        setItems(res.data.items);
        setTotalPages(res.data.totalPages);
      }
    } catch (err) {
      console.error(err);
      setError("Failed to load items");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchItems();
  }, [selectedCategory, search, page]);

  useEffect(() => {
    setPage(1);
  }, [search, selectedCategory]);

  return (
    <div className="flex justify-between bg-[#f1f2f6] min-h-screen">
      <div className="w-[20vw] px-3 py-6 bg-[#f8f9ff]">
        <CategorySidebar
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          setEditingCategory={setEditingCategory}
          setShowCategoryForm={setShowCategoryForm}
          categories={categories}
          setCategories={setCategories}
          fetchCategories={fetchCategories}
        />
      </div>

      <div className="flex flex-col p-6 gap-6 w-[85vw]">
        {/* <div> MAKE FOR LATER ADDING USERS OR ADMIN </div> */}
        <InventoryStats
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
        />

        <Graphs selectedCategory={selectedCategory} />

        {error && <div className="text-red-500 text-center">{error}</div>}

        <ItemsTable
          items={items}
          loading={loading}
          selectedCategory={selectedCategory}
          setShowItemForm={setShowItemForm}
          fetchItems={fetchItems}
          setEditingItem={setEditingItem}
          setShowEditItem={setShowEditItem}
          setSearch={setSearch}
          search={search}
          page={page}
          setPage={setPage}
          totalPages={totalPages}
        />
      </div>

      {showItemForm && selectedCategory && (
        <ItemForm
          setShowItemForm={setShowItemForm}
          selectedCategory={selectedCategory}
          setItems={setItems}
          fetchItems={fetchItems}
          editingItem={editingItem}
        />
      )}

      {showEditItem && (
        <ItemForm
          setShowItemForm={setShowItemForm}
          selectedCategory={selectedCategory}
          setItems={setItems}
          fetchItems={fetchItems}
          editingItem={editingItem}
          setShowEditItem={setShowEditItem}
        />
      )}

      {showCategoryForm && (
        <CategoryForm
          setEditingCategory={setEditingCategory}
          setShowCategoryForm={setShowCategoryForm}
          fetchCategories={fetchCategories}
          editingCategory={editingCategory}
          setSelectedCategory={setSelectedCategory}
          categories={categories}
        />
      )}
    </div>
  );
}
