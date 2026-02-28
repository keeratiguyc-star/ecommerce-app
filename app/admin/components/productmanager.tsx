"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import ProductForm from "./productform";

export default function ProductManager() {
  const [products, setProducts] = useState<any[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<any>(null);

  const fetchProducts = async () => {
    const { data } = await supabase
      .from("products")
      .select("*")
      .order("created_at", { ascending: false });

    if (data) setProducts(data);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const toggleFeatured = async (productId: number, value: boolean) => {
    const { error } = await supabase
      .from("products")
      .update({ is_featured: value })
      .eq("id", productId);

    if (!error) {
      fetchProducts();
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("ลบสินค้านี้ใช่หรือไม่")) return;

    await supabase.from("products").delete().eq("id", id);
    fetchProducts();
  };

  return (
    <div className="bg-white rounded-xl shadow p-4">
      <div className="flex justify-between mb-4">
        <h2 className="font-medium">จัดการสินค้า</h2>
        <button
          onClick={() => {
            setEditing(null);
            setShowForm(true);
          }}
          className="px-4 py-2 bg-indigo-600 text-white rounded-lg"
        >
          + เพิ่มสินค้า
        </button>
      </div>

      <div className="space-y-3">
        {products.map((p) => (
          <div
            key={p.id}
            className="flex items-center gap-4 border rounded-lg p-3"
          >
            {p.image_url && (
              <img
                src={p.image_url}
                className="w-16 h-16 object-cover rounded-lg"
              />
            )}

            <div className="flex-1">
              <p className="font-medium">{p.name}</p>
              <p className="text-sm text-gray-500">฿{p.price}</p>
            </div>

            <button
              onClick={() => toggleFeatured(p.id, !p.is_featured)}
              className={`text-sm px-3 py-1 rounded ${
                p.is_featured
                  ? "bg-green-100 text-green-700"
                  : "bg-gray-100 text-gray-600"
              }`}
            >
              {p.is_featured ? "⭐ สินค้าแนะนำ" : "☆ ไม่แนะนำ"}
            </button>

            <button
              onClick={() => {
                setEditing(p);
                setShowForm(true);
              }}
              className="text-sm px-3 py-1 rounded bg-amber-100 text-amber-700"
            >
              แก้ไข
            </button>

            <button
              onClick={() => handleDelete(p.id)}
              className="text-sm px-3 py-1 rounded bg-red-100 text-red-600"
            >
              ลบ
            </button>
          </div>
        ))}
      </div>

      {showForm && (
        <ProductForm
          product={editing}
          onClose={() => setShowForm(false)}
          onSuccess={fetchProducts}
        />
      )}
    </div>
  );
}
