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

const COLORS = ["#003049", "#14213d", "#fca311", "#94d2bd", "#d62828"];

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
    <div className="w-full h-[30vh] flex gap-6">
      <div className="w-[30vw] h-full rounded-2xl bg-white p-4 shadow-sm border border-gray-100">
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

      <div className="w-2/3 h-full rounded-2xl bg-white p-4 shadow-sm border border-gray-100">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={barData}>
            <CartesianGrid strokeDasharray="3 3" />

            <YAxis />

            <Tooltip />

            <Bar dataKey="value" fill="#003049" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
