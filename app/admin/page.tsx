"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import ProductManager from "./components/productmanager";
import UserManager from "./components/usermanager";

export default function AdminPage() {
  const router = useRouter();
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user") || "null");

    if (!user) {
      router.replace("/login");
      return;
    }

    if (user.role !== "admin") {
      router.replace("/");
      return;
    }

    setChecking(false);
  }, [router]);

  if (checking) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        กำลังตรวจสอบสิทธิ์...
      </div>
    );
  }

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-6xl mx-auto space-y-10">
        <h1 className="text-2xl font-bold">Admin Panel</h1>

        <ProductManager />
        <UserManager />
      </div>
    </div>
  );
}
