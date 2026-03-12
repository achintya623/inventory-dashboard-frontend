import React, { useState, useEffect } from "react";
import api from "../api/api";

export default function InventoryStats({
  selectedCategory,
  setSelectedCategory,
}) {
  const [inventoryItems, setInventoryItems] = useState([]);

  async function fetchItems() {
    if (selectedCategory === null) {
      const res = await api.get("/items/all");
      setInventoryItems(res.data);
    } else {
      const res = await api.get(`/categories/${selectedCategory}/items/all`);
      setInventoryItems(res.data);
    }
  }

  useEffect(() => {
    fetchItems();
  }, [selectedCategory]);

  const totalItems = inventoryItems.length;

  const totalQuantity = inventoryItems.reduce((acc, item) => {
    return acc + item.quantity;
  }, 0);

  const totalValue = inventoryItems.reduce((acc, item) => {
    return acc + item.quantity * item.price;
  }, 0);

  return (
    <div className="flex w-full justify-between h-[12vh] gap-6">
      <div className="rounded-2xl bg-white w-[32%] px-6 py-4 flex flex-col justify-center shadow-sm border border-gray-100">
        <div className="text-sm text-gray-500 font-medium">Total Products</div>
        <div className="font-bold text-3xl text-gray-800 mt-1">
          {totalItems.toLocaleString("en-IN")}
        </div>
      </div>

      <div className="rounded-2xl bg-white w-[32%] px-6 py-4 flex flex-col justify-center shadow-sm border border-gray-100">
        <div className="text-sm text-gray-500 font-medium">Total Stock</div>
        <div className="font-bold text-3xl text-gray-800 mt-1">
          {totalQuantity.toLocaleString("en-IN")}
        </div>
      </div>

      <div className="rounded-2xl bg-white w-[32%] px-6 py-4 flex flex-col justify-center shadow-sm border border-gray-100">
        <div className="text-sm text-gray-500 font-medium">Total Value</div>
        <div className="font-bold text-3xl text-gray-800 mt-1">
          ${totalValue.toLocaleString("en-IN")}
        </div>
      </div>
    </div>
  );
}
