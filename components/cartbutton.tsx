"use client";

import { ShoppingCart } from "lucide-react";
import { useState } from "react";
import CartModal from "./cartmodal";
import { useCart } from "@/context/cartcontext";

type CartButtonProps = {
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
};

export default function CartButton({ onClick }: CartButtonProps) {
  const [open, setOpen] = useState(false);
  const { items } = useCart();

  const totalQty = items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <>
      <button
        onClick={(e) => {
          setOpen(true);
          onClick?.(e);
        }}
        className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#6B4E3D] text-white shadow-xl hover:scale-105 transition"
      >
        <ShoppingCart />
        {totalQty > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-500 text-xs text-white rounded-full px-2">
            {totalQty}
          </span>
        )}
      </button>

      {open && <CartModal onClose={() => setOpen(false)} />}
    </>
  );
}
