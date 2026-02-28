 "use client";

import { useState } from "react";
import { supabase } from "@/lib/supabaseClient";

export default function UserEditModal({
  user,
  onClose,
  onUpdated,
}: {
  user: any;
  onClose: () => void;
  onUpdated: () => void;
}) {
  const [form, setForm] = useState({ ...user });
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    setLoading(true);

    await supabase.from("profiles").update({
      email: form.email,
      password: form.password,
      role: form.role,
      full_name: form.full_name,
      phone: form.phone,
      address: form.address,
      province: form.province,
      district: form.district,
      postal_code: form.postal_code,
    }).eq("id", user.id);

    setLoading(false);
    onUpdated();
    onClose();
  };

  const handleDelete = async () => {
    if (!confirm("ลบผู้ใช้นี้จริงหรือไม่?")) return;

    await supabase.from("profiles").delete().eq("id", user.id);
    onUpdated();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-lg">
        <h2 className="mb-4 text-lg font-semibold">แก้ไขผู้ใช้งาน</h2>

        <div className="space-y-3">
          <Input label="ชื่อ-นามสกุล" value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} />
          <Input label="อีเมล" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <Input label="รหัสผ่าน" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />

          <select
            className="w-full rounded-lg border px-3 py-2 text-sm"
            value={form.role}
            onChange={(e) => setForm({ ...form, role: e.target.value })}
          >
            <option value="user">user</option>
            <option value="admin">admin</option>
          </select>
        </div>

        <div className="mt-6 flex justify-between">
          <button
            onClick={handleDelete}
            className="rounded-lg bg-red-600 px-4 py-2 text-white text-sm"
          >
            ลบผู้ใช้
          </button>

          <div className="flex gap-2">
            <button
              onClick={onClose}
              className="rounded-lg border px-4 py-2 text-sm"
            >
              ยกเลิก
            </button>
            <button
              disabled={loading}
              onClick={handleSave}
              className="rounded-lg bg-amber-600 px-4 py-2 text-white text-sm"
            >
              บันทึก
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Input({
  label,
  ...props
}: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label className="mb-1 block text-xs text-gray-500">{label}</label>
      <input
        {...props}
        className="w-full rounded-lg border px-3 py-2 text-sm"
      />
    </div>
  );
}
