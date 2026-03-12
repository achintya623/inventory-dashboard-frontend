import React, { useEffect, useState } from "react";
import api from "../api/api";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  YAxis,
  CartesianGrid,
} from "recharts";

const COLORS = ["#6366f1", "#22c55e", "#f59e0b", "#ef4444", "#3b82f6"];

export default function Graphs({ selectedCategory }) {
  const [items, setItems] = useState([]);
  const [categories, setCategories] = useState([]);

  async function fetchData() {
    const itemsRes = await api.get("/items/all");
    const catRes = await api.get("/categories");

    setItems(itemsRes.data);
    setCategories(catRes.data);
  }

  useEffect(() => {
    fetchData();
  }, []);

  let pieData = [];
  let barData = [];

  if (selectedCategory === null) {
    pieData = categories.map((cat) => {
      const categoryItems = items.filter((i) => i.category_id === cat.id);

      return {
        name: cat.name,
        value: categoryItems.length, // number of products
      };
    });

    barData = categories.map((cat) => {
      const categoryItems = items.filter((i) => i.category_id === cat.id);

      const totalStock = categoryItems.reduce(
        (sum, item) => sum + item.quantity,
        0,
      );

      return {
        name: cat.name,
        value: totalStock, // total quantity
      };
    });
  } else {
    const categoryItems = items.filter(
      (item) => item.category_id === selectedCategory,
    );

    pieData = categoryItems.map((item) => ({
      name: item.name,
      value: item.quantity,
    }));

    barData = categoryItems.map((item) => ({
      name: item.name,
      value: item.quantity,
    }));
  }

  return (
    <div className="w-full h-[28vh] rounded-2xl bg-white p-4 shadow-sm border border-gray-100 flex gap-6">
      <div className="w-1/2 h-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={pieData} dataKey="value" nameKey="name" outerRadius={85}>
              {pieData.map((entry, index) => (
                <Cell key={index} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>

            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="w-1/2 h-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={barData}>
            <CartesianGrid strokeDasharray="3 3" />

            <YAxis />

            <Tooltip />

            <Bar dataKey="value" fill="#3b82f6" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
