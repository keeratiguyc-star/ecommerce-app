"use client";

import { useState } from "react";
import { useCart } from "@/context/cartcontext";
import LoginRequiredModal from "@/components/loginrequiredmodal";
import { Product } from "@/types/product";

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const [showModal, setShowModal] = useState(false);

  const user =
    typeof window !== "undefined"
      ? JSON.parse(localStorage.getItem("user") || "null")
      : null;

  const handleAddToCart = () => {
    if (!user) {
      setShowModal(true);
      return;
    }

    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: 1,
    });
  };

  return (
    <>
      <div className="bg-white rounded-xl shadow-lg p-4 flex flex-col">
        <img
          src={product.image_url}
          alt={product.name}
          className="h-48 w-full rounded-lg object-cover"
        />

        <h2 className="mt-4 text-lg font-semibold text-gray-700">
          {product.name}
        </h2>

        <p className="mt-1 font-bold text-[#8b4513]">
          ฿{product.price.toLocaleString()}
        </p>

        <button
          onClick={handleAddToCart}
          className="mt-4 w-full rounded-lg bg-[#a0522d] py-2 text-white hover:bg-[#8b4513]"
        >
          เพิ่มลงตะกร้า
        </button>

        {showModal && <LoginRequiredModal onClose={() => setShowModal(false)} />}
      </div>
    </>
  );
}
