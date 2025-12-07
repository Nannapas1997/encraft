"use client";
import Image from "next/image";
import { Container } from "@mui/material";
import CartIcon from "@/app/student/components/Header/CartIcon";
import { useState, useRef, useEffect } from "react";
import Link from 'next/link';

export default function StudentHeader() {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <>
      <header className="relative z-50">
        <Container
          maxWidth="xl"
          className="w-full h-auto py-2"
        >
          <div className="flex flex-row justify-between gap-5 items-center">

            <Image src="/logo.png" alt="Encraft logo" width={150} height={30} />

            <div className="flex flex-row justify-end gap-6 items-center">
              <a href=""><p>การเรียนรู้ของฉัน</p></a>

              {/* ❤️ Heart */}
              <Image src="/heart.svg" alt="heart" width={30} height={30} />

              {/* 🛒 Cart with badge */}
              <CartIcon />

              {/* 👩 Profile Dropdown */}
              <div className="relative" ref={menuRef}>
                <button
                  onClick={() => setIsOpen(!isOpen)}
                  className="focus:outline-none transition-transform active:scale-95 block"
                >
                  <Image
                    src="/woman2.svg"
                    alt="woman"
                    width={40}
                    height={40}
                    className="rounded-full cursor-pointer hover:opacity-80 transition-opacity border border-gray-200"
                  />
                </button>
                {isOpen && (
                  <div
                    ref={menuRef}
                    className="absolute top-[55px] bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden animate-fadeIn"
                    style={{
                      right: "0px",                       // ชิดขวา
                      maxWidth: "calc(100vw - 20px)",      // ป้องกันล้นจอ
                      width: "300px",                      // กำหนดขนาด
                    }}
                  >
                    {/* Arrow (ลูกศร) */}
                    <div
                      className="absolute -top-2 w-4 h-4 bg-white rotate-45 border-l border-t border-gray-100"
                      style={{
                        right: "16px",                    // ปรับให้ arrow ชี้ใกล้ avatar
                      }}
                    />

                    {/* PROFILE HEADER */}
                    <div className="p-5 border-b bg-white">
                      <div className="flex items-center gap-4">
                        <div className="relative w-[55px] h-[55px] rounded-full overflow-hidden border">
                          <Image src="/woman2.svg" alt="avatar" fill className="object-cover" />
                        </div>

                        <div>
                          <p className="font-bold text-[16px] text-gray-900">ลลิตา รักชาติไทย</p>
                          <p className="text-gray-400 text-[13px]">lalita@mail.com</p>
                        </div>
                      </div>
                    </div>

                    {/* MENU */}
                    <div className="bg-white">
                      <Link href="/student/setting" className="block px-6 py-3 hover:bg-gray-50 border-b text-[15px]">การตั้งค่าบัญชี</Link>
                      <Link href="/student/profile" className="block px-6 py-3 hover:bg-gray-50 text-[15px]">แก้ไขโปรไฟล์</Link>
                      <Link href="/student/help-center-1" className="block px-6 py-3 hover:bg-gray-50 text-[15px]">ความช่วยเหลือและการสนับสนุน</Link>
                      <Link href="#" className="block px-6 py-3 hover:bg-gray-50 text-[15px]">ลงชื่อออก</Link>
                    </div>
                  </div>
                )}
              </div>

            </div>
          </div>
        </Container>
      </header>
    </>
  );
}