"use client";

import { useEffect, useRef, useState } from "react";
import { supabase } from "@/lib/supabaseClient";

type Product = {
  id?: number;
  name: string;
  price: number;
  category_id: number;
  image_url?: string;
};

type Category = {
  id: number;
  name: string;
};

export default function ProductForm({
  product,
  onClose,
  onSuccess,
}: {
  product?: Product | null;
  onClose: () => void;
  onSuccess: () => void;
}) {
  const [loading, setLoading] = useState(false);
  const [categories, setCategories] = useState<Category[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [form, setForm] = useState<Product>({
    name: "",
    price: 0,
    category_id: 0,
    image_url: "",
  });

  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);

  /* ---------- load categories ---------- */
  useEffect(() => {
    const loadCategories = async () => {
      const { data, error } = await supabase
        .from("categories")
        .select("id, name")
        .order("id");

      if (!error && data) {
        setCategories(data);

        // default category
        if (!product && data.length > 0) {
          setForm((f) => ({ ...f, category_id: data[0].id }));
        }
      }
    };

    loadCategories();
  }, [product]);

  /* ---------- load product (edit mode) ---------- */
  useEffect(() => {
    if (product) {
      setForm(product);
      setPreview(product.image_url || null);
    }
  }, [product]);

  /* ---------- upload image ---------- */
  const uploadImage = async () => {
    if (!file) return form.image_url;

    const ext = file.name.split(".").pop();
    const fileName = `${Date.now()}.${ext}`;

    const { error } = await supabase.storage
      .from("product-images")
      .upload(fileName, file);

    if (error) {
      console.error(error);
      return null;
    }

    const { data } = supabase.storage
      .from("product-images")
      .getPublicUrl(fileName);

    return data.publicUrl;
  };

  /* ---------- save ---------- */
  const handleSave = async () => {
    setLoading(true);

    const imageUrl = await uploadImage();
    if (!imageUrl) return setLoading(false);

    const payload = {
      name: form.name,
      price: Number(form.price),
      category_id: Number(form.category_id),
      image_url: imageUrl,
    };

    let error;
    if (product?.id) {
      ({ error } = await supabase
        .from("products")
        .update(payload)
        .eq("id", product.id));
    } else {
      ({ error } = await supabase.from("products").insert(payload));
    }

    setLoading(false);
    if (!error) {
      onSuccess();
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
        <h2 className="mb-4 text-xl font-semibold">
          {product ? "แก้ไขสินค้า" : "เพิ่มสินค้าใหม่"}
        </h2>

        <div className="space-y-4">
          <input
            type="text"
            placeholder="ชื่อสินค้า"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full rounded-lg border px-4 py-2"
          />

          <input
            type="number"
            placeholder="ราคา"
            value={form.price || ""}
            onChange={(e) =>
              setForm({ ...form, price: Number(e.target.value) })
            }
            className="w-full rounded-lg border px-4 py-2"
          />

          {/* category dropdown */}
          <select
            value={form.category_id}
            onChange={(e) =>
              setForm({ ...form, category_id: Number(e.target.value) })
            }
            className="w-full rounded-lg border px-4 py-2"
          >
            {categories.length === 0 ? (
              <option>กำลังโหลดหมวดหมู่...</option>
            ) : (
              categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))
            )}
          </select>

          {/* image */}
          <div className="space-y-2">
            {preview ? (
              <img
                src={preview}
                className="h-40 w-full rounded-lg border object-cover"
              />
            ) : (
              <div className="flex h-40 items-center justify-center rounded-lg border text-gray-400">
                ยังไม่ได้เลือกรูป
              </div>
            )}

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              hidden
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (!f) return;
                setFile(f);
                setPreview(URL.createObjectURL(f));
              }}
            />

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="w-full rounded-lg border border-dashed px-4 py-2 text-sm hover:bg-gray-100"
            >
              📁 เลือกรูปจากเครื่อง
            </button>
          </div>
        </div>

        <div className="mt-6 flex justify-end gap-3">
          <button onClick={onClose} className="rounded-lg border px-4 py-2">
            ยกเลิก
          </button>
          <button
            onClick={handleSave}
            disabled={loading}
            className="rounded-lg bg-amber-600 px-4 py-2 text-white hover:bg-amber-700 disabled:opacity-50"
          >
            {loading ? "กำลังบันทึก..." : "บันทึก"}
          </button>
        </div>
      </div>
    </div>
  );
}
