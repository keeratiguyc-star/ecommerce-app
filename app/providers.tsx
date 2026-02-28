"use client";

import { useState } from "react";
import Navbar from "@/components/navbar";
import { CartProvider } from "@/context/cartcontext";
import CartButton from "@/components/cartbutton";

export default function Providers({
  children,
}: {
  children: React.ReactNode;
}) {
  const [cartOpen, setCartOpen] = useState(false);

  return (
    <CartProvider>
      <Navbar />

      <main>{children}</main>

      {/* ปุ่มตะกร้าลอย */}
      <CartButton onClick={() => setCartOpen(true)} />
    </CartProvider>
  );
}
