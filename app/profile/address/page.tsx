"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { MapPin, Phone, User } from "lucide-react";

export default function AddressPage() {
  const [orders, setOrders] = useState<any[]>([]);

  const [loading, setLoading] = useState(false);

  const [toast, setToast] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const [form, setForm] = useState({
    full_name: "",
    phone: "",
    address: "",
    province: "",
    district: "",
    postal_code: "",
  });

  const user =
    typeof window !== "undefined"
      ? JSON.parse(localStorage.getItem("user") || "{}")
      : null;

  const userId = user && user.id ? user.id : null;

  console.log("userId:", userId);

  useEffect(() => {
    if (!userId) return;

    const fetchOrders = async () => {
      const { data, error } = await supabase
        .from("orders")
        .select(
          `
      id,
      total,
      status,
      created_at,
      order_items (
      id,
      product_name,
      price,
      quantity
        )
      `,
        )
        .eq("user_id", userId)
        .eq("status", "pending")
        .order("created_at", { ascending: false });

      if (!error && data) {
        setOrders(data);
      }
    };

    fetchOrders();
  }, [userId]);

  function StatusBadge({ status }: { status: string }) {
    if (status === "pending") {
      return (
        <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-700">
          กำลังดำเนินการ
        </span>
      );
    }

    return null;
  }

  useEffect(() => {
    if (!userId) return;

    const fetchProfile = async () => {
      const { data } = await supabase
        .from("profiles")
        .select("full_name, phone, address, province, district, postal_code")
        .eq("id", userId)
        .maybeSingle();

      if (data) setForm(data);
    };

    fetchProfile();
  }, [userId]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async () => {
    if (!userId) return;

    setLoading(true);

    const { error } = await supabase
      .from("profiles")
      .update(form)
      .eq("id", userId);

    setLoading(false);

    if (error) {
      setToast({
        type: "error",
        message: "บันทึกข้อมูลไม่สำเร็จ",
      });
    } else {
      setToast({
        type: "success",
        message: "บันทึกข้อมูลเรียบร้อยแล้ว",
      });
    }

    // ซ่อน toast อัตโนมัติ
    setTimeout(() => setToast(null), 3000);
  };

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="mx-auto max-w-2xl">
        {/* Card */}
        <div className="rounded-2xl bg-white p-8 shadow-lg">
          <h1 className="text-2xl font-semibold text-gray-800 mb-2">
            ข้อมูลส่วนตัว
          </h1>
          <p className="text-sm text-gray-500 mb-8">
            ใช้สำหรับการจัดส่งสินค้าและติดต่อ
          </p>

          <div className="space-y-6">
            {/* ชื่อ */}
            <Input
              icon={<User className="w-4 h-4" />}
              name="full_name"
              value={form.full_name}
              onChange={handleChange}
              placeholder="ชื่อ - นามสกุล"
            />

            {/* เบอร์ */}
            <Input
              icon={<Phone className="w-4 h-4" />}
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="เบอร์โทรศัพท์"
            />

            {/* ที่อยู่ */}
            <Input
              icon={<MapPin className="w-4 h-4" />}
              name="address"
              value={form.address}
              onChange={handleChange}
              placeholder="ที่อยู่"
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Input
                name="province"
                value={form.province}
                onChange={handleChange}
                placeholder="จังหวัด"
              />
              <Input
                name="district"
                value={form.district}
                onChange={handleChange}
                placeholder="อำเภอ / เขต"
              />
              <Input
                name="postal_code"
                value={form.postal_code}
                onChange={handleChange}
                placeholder="รหัสไปรษณีย์"
              />
            </div>
          </div>

          {/* Save button */}
          <button
            onClick={handleSave}
            disabled={loading}
            className="mt-10 w-full rounded-xl bg-amber-600 py-3 text-white font-medium
                       hover:bg-amber-700 transition
                       disabled:opacity-50"
          >
            {loading ? "กำลังบันทึก..." : "บันทึกข้อมูล"}
          </button>
        </div>
      </div>

      {toast && (
        <div
          className={`fixed top-6 right-6 z-50 flex items-center gap-3 rounded-xl px-5 py-4 shadow-lg
      animate-slide-in
      ${
        toast.type === "success"
          ? "bg-green-50 text-green-700 border border-green-200"
          : "bg-red-50 text-red-700 border border-red-200"
      }`}
        >
          <div className="text-sm font-medium">{toast.message}</div>
        </div>
      )}
      {/* ===== Order History ===== */}
      <div className="mt-16 mx-auto max-w-2xl">
        <h2 className="mb-4 text-xl font-semibold text-gray-800">
          ประวัติการสั่งซื้อ
        </h2>

        {orders.length === 0 ? (
          <div className="rounded-xl border border-dashed border-gray-300 bg-gray-50 p-6 text-center text-sm text-gray-500">
            ยังไม่มีรายการสั่งซื้อ
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <details
                key={order.id}
                className="group rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-md"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500">
                      #{order.id.slice(0, 8)} •{" "}
                      {new Date(order.created_at).toLocaleDateString("th-TH")}
                    </p>
                    <p className="mt-1 font-semibold text-gray-800">
                      ฿{order.total.toLocaleString()}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <StatusBadge status={order.status} />
                    <span className="text-sm text-gray-400 group-open:rotate-180 transition">
                      ▼
                    </span>
                  </div>
                </summary>

                {/* Items */}
                <div className="mt-4 space-y-2 border-t pt-4 text-sm">
                  {order.order_items.map((item: any) => (
                    <div
                      key={item.id}
                      className="flex justify-between text-gray-700"
                    >
                      <span>
                        {item.product_name} × {item.quantity}
                      </span>
                      <span>
                        ฿{(item.price * item.quantity).toLocaleString()}
                      </span>
                    </div>
                  ))}
                </div>
              </details>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ===== Reusable Input ===== */
function Input({
  icon,
  ...props
}: {
  icon?: React.ReactNode;
} & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className="relative">
      {icon && (
        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
          {icon}
        </div>
      )}
      <input
        {...props}
        value={props.value ?? ""}
        className={`w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm
          ${icon ? "pl-10" : ""}
          focus:border-amber-500 focus:ring-2 focus:ring-amber-200
          transition outline-none`}
      />
    </div>
  );
}
