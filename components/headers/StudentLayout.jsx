"use client";

import Image from "next/image";
import { useCart } from "@/app/context/CartContext";

export default function StudentHeader() {
  const { cartCount } = useCart();
   
  return (
    <header className="flex justify-between items-center p-4">
      <Image src="/logo.png" width={120} height={40} alt="logo" />

      <div className="relative cursor-pointer">
        <Image src="/basket.svg" width={35} height={35} alt="cart" />

        {cartCount > 0 && (
          <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
            {cartCount}
          </span>
        )}
      </div>
    </header>
  );
}
