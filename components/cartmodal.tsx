"use client";

import { X, Plus, Minus, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { useCart } from "@/context/cartcontext";
import { supabase } from "@/lib/supabaseClient";
import { useRouter } from "next/navigation";

export default function CartModal({ onClose }: { onClose: () => void }) {
  const [showAddressWarning, setShowAddressWarning] = useState(false);
  const [addressComplete, setAddressComplete] = useState(false);
  const { items, increaseQty, decreaseQty, removeItem, clearCart } = useCart();
  const [address, setAddress] = useState("กำลังโหลดที่อยู่...");

  const router = useRouter();

  const [toast, setToast] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const handleCheckout = async () => {
    if (items.length === 0) {
      setToast({
        type: "error",
        message: "ไม่มีสินค้าในตะกร้า",
      });
      return;
    }

    const user =
      typeof window !== "undefined"
        ? JSON.parse(localStorage.getItem("user") || "{}")
        : null;

    if (!user?.id) {
      setToast({
        type: "error",
        message: "กรุณาเข้าสู่ระบบก่อนสั่งซื้อ",
      });
      return;
    }

    // 1️⃣ สร้าง order
    const { data: order, error } = await supabase
      .from("orders")
      .insert({
        user_id: user.id,
        total: items.reduce((sum, i) => sum + i.price * i.quantity, 0),
        status: "pending",
      })
      .select()
      .single();

    if (error || !order) {
      setToast({
        type: "error",
        message: "สั่งซื้อไม่สำเร็จ กรุณาลองใหม่",
      });
      return;
    }

    // 2️⃣ สร้าง order_items
    const orderItems = items.map((item) => ({
      order_id: order.id,
      product_name: item.name,
      price: item.price,
      quantity: item.quantity,
    }));

    await supabase.from("order_items").insert(orderItems);

    clearCart();

    setToast({
      type: "success",
      message: "🎉 สั่งซื้อสำเร็จ ขอบคุณที่ใช้บริการ",
    });

    // ปิด modal หลัง 1.5 วิ
    setTimeout(() => {
      setToast(null);
      onClose();
    }, 2500);
  };

  // รวมราคา
  const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  useEffect(() => {
    const checkAddress = async () => {
      const user =
        typeof window !== "undefined"
          ? JSON.parse(localStorage.getItem("user") || "{}")
          : null;

      if (!user?.id) return;

      const { data } = await supabase
        .from("profiles")
        .select("address, province, district, postal_code")
        .eq("id", user.id)
        .maybeSingle();

      if (
        data &&
        data.address &&
        data.province &&
        data.district &&
        data.postal_code
      ) {
        setAddressComplete(true);
      } else {
        setAddressComplete(false);
      }
    };

    checkAddress();
  }, []);

  // 🔥 ดึงที่อยู่จาก profiles โดยใช้ email
  useEffect(() => {
    const fetchAddress = async () => {
      const storedUser = localStorage.getItem("user");

      if (!storedUser) {
        setAddress("กรุณาเข้าสู่ระบบ");
        return;
      }

      const user = JSON.parse(storedUser);

      const { data, error } = await supabase
        .from("profiles")
        .select("address, district, province, postal_code")
        .eq("email", user.email)
        .single();

      if (error || !data) {
        setAddress("ยังไม่ได้กรอกที่อยู่");
        return;
      }

      setAddress(
        `${data.address ?? ""} ${data.district ?? ""} ${data.province ?? ""} ${data.postal_code ?? ""}`,
      );
    };

    fetchAddress();
  }, []);

  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex items-end md:items-center justify-center">
      <div className="w-full md:max-w-lg bg-white rounded-t-3xl md:rounded-3xl p-6 shadow-xl">
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-[#6B4E3D]">ตะกร้าสินค้า</h2>
          <button onClick={onClose}>
            <X />
          </button>
        </div>

        {/* Items */}
        <div className="space-y-4 max-h-64 overflow-auto">
          {items.length === 0 && (
            <p className="text-center text-gray-500">ยังไม่มีสินค้าในตะกร้า</p>
          )}

          {items.map((item) => (
            <div
              key={item.id}
              className="flex justify-between items-center border-b pb-3"
            >
              <div>
                <p className="font-medium text-gray-700">{item.name}</p>
                <p className="text-sm text-gray-500">
                  ฿{item.price.toLocaleString()}
                </p>

                <div className="flex items-center gap-2 mt-2">
                  <button
                    onClick={() => decreaseQty(item.id)}
                    className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center"
                  >
                    <Minus size={16} />
                  </button>

                  <span className="w-6 text-center">{item.quantity}</span>

                  <button
                    onClick={() => increaseQty(item.id)}
                    className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center"
                  >
                    <Plus size={16} />
                  </button>
                </div>
              </div>

              <div className="text-right">
                <p className="font-semibold text-[#6B4E3D]">
                  ฿{(item.price * item.quantity).toLocaleString()}
                </p>

                <button
                  onClick={() => removeItem(item.id)}
                  className="text-red-500 hover:text-red-600 mt-2"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Address */}
        <div className="mt-6 bg-amber-50 rounded-xl p-4 text-sm">
          <p className="font-semibold text-[#6B4E3D] mb-1">ที่อยู่จัดส่ง</p>
          <p>{address}</p>
        </div>

        {/* Footer */}
        <div className="mt-6 flex justify-between items-center">
          <span className="font-bold text-lg">
            รวม ฿{total.toLocaleString()}
          </span>
          <button
            onClick={() => {
              if (!addressComplete) {
                setShowAddressWarning(true);
                return;
              }

              handleCheckout();
            }}
            disabled={items.length === 0}
            className="bg-[#6B4E3D] text-white px-6 py-2 rounded-xl
             hover:bg-[#5A4032] transition disabled:opacity-50"
          >
            สั่งซื้อ
          </button>
        </div>
      </div>

      {toast && (
        <div
          className={`fixed top-6 right-6 z-[999] rounded-xl px-5 py-4 shadow-lg
      animate-slide-in
      ${
        toast.type === "success"
          ? "bg-green-50 text-green-700 border border-green-200"
          : "bg-red-50 text-red-700 border border-red-200"
      }`}
        >
          <p className="text-sm font-medium">{toast.message}</p>
        </div>
      )}

      {showAddressWarning && (
        <div className="fixed inset-0 z-[60] bg-black/40 flex items-center justify-center">
          <div className="bg-white rounded-2xl w-full max-w-sm p-6 shadow-xl animate-scale-in">
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              ยังไม่ได้กรอกที่อยู่
            </h3>

            <p className="text-sm text-gray-600 mb-6">
              กรุณากรอกข้อมูลที่อยู่จัดส่งก่อนทำการสั่งซื้อ
            </p>

            <div className="flex gap-3">
              <button
                onClick={() => setShowAddressWarning(false)}
                className="flex-1 rounded-xl border border-gray-300 py-2 text-gray-600
                     hover:bg-gray-100 transition"
              >
                ปิด
              </button>

              <button
                onClick={() => {
                  setShowAddressWarning(false);
                  router.push("/profile/address");
                  setTimeout(() => {
                    onClose();
                  }, 1500);
                }}
                className="flex-1 rounded-xl bg-amber-600 py-2 text-white
                     hover:bg-amber-700 transition"
              >
                ไปกรอกที่อยู่
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
