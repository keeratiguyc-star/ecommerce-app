"use client";

import { Minus, Plus, Trash2, MapPin } from "lucide-react";
import { useCart } from "@/context/cartcontext";
import { supabase } from "@/lib/supabaseClient";
import { useEffect, useState } from "react";

export default function CartPopup({
  onClose,
}: {
  onClose: () => void;
}) {
  const {
  items,
  increaseQty,
  decreaseQty,
  removeItem,
} = useCart();
  const [address, setAddress] = useState<any>(null);

  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  useEffect(() => {
    const fetchAddress = async () => {
      const user = JSON.parse(localStorage.getItem("user") || "null");
      if (!user) return;

      const { data } = await supabase
        .from("profiles")
        .select("address")
        .eq("email", user.email)
        .single();

      setAddress(data?.address);
    };

    fetchAddress();
  }, []);

  return (
    <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center">
      <div className="bg-white rounded-2xl w-full max-w-md p-6 shadow-xl">
        <h2 className="text-xl font-bold mb-4 text-gray-700">
          ตะกร้าสินค้า
        </h2>

        {/* ที่อยู่ */}
        <div className="bg-amber-50 rounded-xl p-3 mb-4 text-sm text-gray-700 flex gap-2">
          <MapPin className="w-4 h-4 mt-1" />
          {address || "ยังไม่ได้กรอกที่อยู่"}
        </div>

        {/* รายการสินค้า */}
        <div className="space-y-3 max-h-64 overflow-y-auto">
          {items.length === 0 && (
            <p className="text-center text-gray-500">
              ไม่มีสินค้าในตะกร้า
            </p>
          )}

          {items.map((item) => (
            <div
              key={item.id}
              className="flex justify-between items-center border-b pb-2"
            >
              <div>
                <p className="font-medium text-gray-700">
                  {item.name}
                </p>
                <p className="text-sm text-gray-500">
                  ฿{item.price.toLocaleString()}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => decreaseQty(item.id)}
                  className="p-1 rounded hover:bg-gray-100"
                >
                  <Minus size={16} />
                </button>

                <span className="w-6 text-center">
                  {item.quantity}
                </span>

                <button
                  onClick={() => increaseQty(item.id)}
                  className="p-1 rounded hover:bg-gray-100"
                >
                  <Plus size={16} />
                </button>

                <button
                  onClick={() => removeItem(item.id)}
                  className="p-1 text-red-500 hover:bg-red-50 rounded"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* รวมราคา */}
        <div className="mt-4 flex justify-between font-bold text-gray-700">
          <span>รวม</span>
          <span>฿{total.toLocaleString()}</span>
        </div>

        <button
          onClick={onClose}
          className="mt-5 w-full bg-[#a0522d] text-white py-2 rounded-xl hover:bg-[#8b4513]"
        >
          ปิด
        </button>
      </div>
    </div>
  );
}
