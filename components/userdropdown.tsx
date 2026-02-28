"use client";

import { ChevronDown, LogOut, User, Shield } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function UserDropdown({
  user,
  variant = "desktop",
}: {
  user: any;
  variant?: "desktop" | "mobile";
}) {
  const [open, setOpen] = useState(false);
  const isMobile = variant === "mobile";

  const logout = () => {
    localStorage.removeItem("user");
    window.location.href = "/";
  };

  return (
    <div className={`relative ${isMobile ? "w-full" : ""}`}>
      {/* Trigger */}
      <button
        onClick={() => setOpen(!open)}
        className={
          isMobile
            ? "flex w-full items-center justify-between px-4 py-2 text-sm font-medium text-gray-700 hover:text-amber-700 transition"
            : "flex items-center gap-2 text-sm font-medium text-white hover:text-amber-100 transition"
        }
      >
        <span className="truncate">{user.username}</span>
        <ChevronDown
          className={`w-4 h-4 transition-transform ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* Dropdown */}
      {open && (
        <div
          className={
            isMobile
              ? "mt-2 overflow-hidden rounded-xl border border-gray-200 bg-amber-50"
              : "absolute right-0 mt-3 w-56 overflow-hidden rounded-xl bg-amber-50 shadow-xl z-50"
          }
        >
          {user.role === "admin" && (
            <Link
              href="/admin"
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-amber-100 hover:text-amber-700 transition"
            >
              <Shield className="w-4 h-4" />
              Admin Panel
            </Link>
          )}

          <Link
            href="/profile/address"
            onClick={() => setOpen(false)}
            className="flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-amber-100 hover:text-amber-700 transition"
          >
            <User className="w-4 h-4" />
            ข้อมูลส่วนตัว
          </Link>

          <button
            onClick={logout}
            className="flex w-full items-center gap-3 px-4 py-3 text-sm text-red-600 hover:bg-red-50 transition"
          >
            <LogOut className="w-4 h-4" />
            ออกจากระบบ
          </button>
        </div>
      )}
    </div>
  );
}
