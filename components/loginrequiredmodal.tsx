"use client";

import { X, LogIn } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

export default function LoginRequiredModal({
  onClose,
}: {
  onClose: () => void;
}) {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    return () => setMounted(false);
  }, []);

  const goToLogin = () => {
    onClose();
    router.push("/login");
  };

  const modal = (
    <div className="fixed inset-0 z-[9999] bg-black/40 flex items-center justify-center">
      <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl animate-scale-in">
        {/* Header */}
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-semibold text-gray-800">
            แจ้งเตือน
          </h2>
          <button onClick={onClose}>
            <X className="w-5 h-5 text-gray-400 hover:text-gray-600" />
          </button>
        </div>

        {/* Message */}
        <p className="text-sm text-gray-600 mb-6">
          กรุณาเข้าสู่ระบบก่อนเพิ่มสินค้าเข้าตะกร้า
        </p>

        {/* Actions */}
        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 rounded-xl border border-gray-300 py-2 text-sm text-gray-700 hover:bg-gray-100"
          >
            ยกเลิก
          </button>

          <button
            onClick={goToLogin}
            className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-amber-600 py-2 text-sm font-medium text-white hover:bg-amber-700"
          >
            <LogIn className="w-4 h-4" />
            ไปหน้าเข้าสู่ระบบ
          </button>
        </div>
      </div>
    </div>
  );

  if (!mounted) return null;
  return createPortal(modal, document.body);
}
