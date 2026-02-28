"use client";

import { useEffect, useState } from "react";

const images = [
  "/img/IMG_20260127_110436.jpg",
  "/img/IMG_20260127_110158.jpg",
  "/img/IMG_20260127_104242.jpg",
];

export default function Banner() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative h-[45vh] overflow-hidden mb-8">
      {/* Background images */}
      {images.map((img, index) => (
        <div
          key={index}
          className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000
            ${index === current ? "opacity-100" : "opacity-0"}`}
          style={{ backgroundImage: `url(${img})` }}
        />
      ))}

      {/* Overlay + Text */}
      <div className="relative z-10 h-full flex flex-col justify-center items-center
                      text-white bg-black/40 text-center px-4">
        <h2 className="text-3xl sm:text-4xl font-bold mb-4">
          ยินดีต้อนรับสู่ ThaiCraft Market
        </h2>
        <p className="text-lg sm:text-xl max-w-2xl text-amber-100 drop-shadow">
          ค้นหาสินค้าแฮนด์เมดคุณภาพจากชุมชนท้องถิ่นของเรา
        </p>
      </div>

      {/* Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-3 h-3 rounded-full transition-all
              ${
                index === current
                  ? "bg-white scale-125"
                  : "bg-white/50 hover:bg-white"
              }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
