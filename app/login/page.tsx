"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";
import { Eye, EyeOff } from "lucide-react";
import Link from "next/link";
import SuccessModal from "@/components/successmodal";

export default function LoginPage() {
  const router = useRouter();

  const [showSuccess, setShowSuccess] = useState(false);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const { data: user } = await supabase
      .from("profiles")
      .select("*")
      .eq("email", email)
      .eq("password", password)
      .single();

    setLoading(false);

    if (!user) {
      setError("อีเมลหรือรหัสผ่านไม่ถูกต้อง");
    } else {
      // งานเรียน: เก็บ user id ไว้
      localStorage.setItem("user", JSON.stringify(user));
      setShowSuccess(true);
      setTimeout(() => {
        window.location.href = "/";
      }, 1500);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[url('/img/Banner.jpg')] bg-cover bg-center">
      <div className="bg-white backdrop-blur-md rounded-3xl shadow-2xl p-10 w-full max-w-md">
        <h1 className="text-3xl font-bold mb-6 text-center text-[#6B4E3D]">
          เข้าสู่ระบบ ThaiCraft Market
        </h1>

        {error && (
          <div className="bg-red-100 text-red-700 p-3 rounded-xl mb-4 text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <input
            type="email"
            placeholder="อีเมล"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="px-4 py-3 border rounded-xl focus:ring-2 focus:ring-[#A47148]"
            required
          />

          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="รหัสผ่าน"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-[#A47148]"
              required
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-[#6B4E3D]"
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="bg-[#6B4E3D] hover:bg-[#5A4032] text-white font-semibold py-3 rounded-xl transition"
          >
            {loading ? "กำลังเข้าสู่ระบบ..." : "เข้าสู่ระบบ"}
          </button>
        </form>

        <p className="text-center mt-6 text-[#6B4E3D]">
          ยังไม่มีบัญชี?{" "}
          <Link href="/register" className="font-semibold underline">
            สมัครสมาชิก
          </Link>
        </p>
      </div>
      {showSuccess && <SuccessModal message="เข้าสู่ระบบสำเร็จ" />}
    </div>
  );
}
