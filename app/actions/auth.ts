"use server";

import { supabase } from "@/lib/supabaseClient";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";

export async function registerAction(formData: FormData) {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;
  const confirmPassword = formData.get("confirmPassword") as string;

  if (password !== confirmPassword) {
    return { error: "รหัสผ่านไม่ตรงกัน" };
  }

  const { error } = await supabase.from("profiles").insert({
    email,
    password,
    role: "user",
  });

  if (error) {
    return { error: "Email นี้ถูกใช้แล้ว" };
  }

  redirect("/login");
}

export async function loginAction(formData: FormData) {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  const { data: user } = await supabase
    .from("profiles")
    .select("*")
    .eq("email", email)
    .eq("password", password)
    .single();

  if (!user) {
    return { error: "อีเมลหรือรหัสผ่านไม่ถูกต้อง" };
  }

  // เก็บ session แบบง่าย (พอส่งงาน)
  (
    await // เก็บ session แบบง่าย (พอส่งงาน)
    cookies()
  ).set("user_id", user.id, {
    httpOnly: true,
    path: "/",
  });

  redirect("/");
}
