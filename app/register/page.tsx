"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";
import { Eye, EyeOff } from "lucide-react";
import Link from "next/link";
import SuccessModal from "@/components/successmodal";

export default function RegisterPage() {
  const router = useRouter();

  const [showSuccess, setShowSuccess] = useState(false);

  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [showPassword, setShowPassword] = useState(false);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (password !== confirmPassword) {
      setError("รหัสผ่านไม่ตรงกัน");
      return;
    }

    setLoading(true);

    const { error } = await supabase.from("profiles").insert({
      email,
      username,
      password,
      role: "user",
    });

    setLoading(false);

    if (error) {
      setError("อีเมลนี้ถูกใช้งานแล้ว");
    } else {
      setShowSuccess(true);
      setTimeout(() => {
        router.push("/login");
      }, 1500);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[url('/img/Banner.jpg')] bg-cover bg-center">
      <div className="bg-white backdrop-blur-md rounded-3xl shadow-2xl p-10 w-full max-w-md">
        <h1 className="text-3xl font-bold mb-6 text-center text-[#6B4E3D]">
          สมัครสมาชิก ThaiCraft Market
        </h1>

        {error && (
          <div className="bg-red-100 text-red-700 p-3 rounded-xl mb-4 text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleRegister} className="flex flex-col gap-4">
          <input
            type="email"
            placeholder="อีเมล"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="px-4 py-3 border rounded-xl focus:ring-2 focus:ring-[#A47148]"
            required
          />
          <input
            type="text"
            placeholder="ชื่อผู้ใช้"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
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

          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="ยืนยันรหัสผ่าน"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-[#A47148] pr-12"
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
            {loading ? "กำลังสมัคร..." : "สมัครสมาชิก"}
          </button>
        </form>

        <p className="text-center mt-6 text-[#6B4E3D]">
          มีบัญชีแล้ว?{" "}
          <Link href="/login" className="font-semibold underline">
            เข้าสู่ระบบ
          </Link>
        </p>
      </div>
      {showSuccess && <SuccessModal message="สมัครสมาชิกสำเร็จ" />}
    </div>
  );
}
