"use client";
import Image from "next/image";
import { useCart } from "@/app/context/CartContext";

export default function CartIcon() {
    const { cartCount } = useCart();

    return (
        <div className="relative">
            {/* ICON CART */}
            <Image src="/basket.svg" width={30} height={30} alt="basket" />

            {/* 🔴 RED BADGE */}
            {cartCount > 0 && (
                <span
                    className="absolute -top-1 -right-1 bg-red-600 text-white text-xs font-bold
          w-5 h-5 flex items-center justify-center rounded-full"
                >
                    {cartCount}
                </span>
            )}
        </div>
    );
}
