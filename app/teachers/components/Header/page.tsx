"use client";

import { useState } from "react";
import { Container } from "@mui/material";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(href + "/");
  };

  return (
    <header className="w-full bg-white shadow-sm">
      <Container maxWidth="xl">
        <nav className="flex items-center gap-10 py-4 relative">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <Image src="/logo.png" alt="Encraft logo" width={150} height={30} />
          </div>

          {/* Menu desktop (แสดงเฉพาะ > 1137px) */}
          <ul className="hidden min-[1138px]:flex gap-20 text-[20px]">
            <li>
              <Link
                href="/"
                aria-current={isActive("/") ? "page" : undefined}
                className={`${
                  isActive("/")
                    ? "border-b-4 border-[#AF0000] text-[#AF0000]"
                    : "border-b-2 border-transparent hover:text-[#AF0000]"
                } pb-1 transition-colors`}
              >
                หน้าหลัก
              </Link>
            </li>
            <li>
              <Link
                href="/teachers/articles"
                aria-current={isActive("/teachers/articles") ? "page" : undefined}
                className={`${
                  isActive("/teachers/articles")
                    ? "border-b-4 border-[#AF0000] text-[#AF0000]"
                    : "border-b-2 border-transparent hover:text-[#AF0000]"
                } pb-1 transition-colors`}
              >
                บทความ
              </Link>
            </li>
            <li>
              <Link
                href="/teachers/about"
                aria-current={isActive("/teachers/about") ? "page" : undefined}
                className={`${
                  isActive("/teachers/about")
                    ? "border-b-4 border-[#AF0000] text-[#AF0000]"
                    : "border-b-2 border-transparent hover:text-[#AF0000]"
                } pb-1 transition-colors`}
              >
                เกี่ยวกับเรา
              </Link>
            </li>
            <li>
              <Link
                href="/teachers/faq"
                aria-current={isActive("/teachers/faq") ? "page" : undefined}
                className={`${
                  isActive("/teachers/faq")
                    ? "border-b-4 border-[#AF0000] text-[#AF0000]"
                    : "border-b-2 border-transparent hover:text-[#AF0000]"
                } pb-1 transition-colors`}
              >
                คำถามที่พบบ่อย
              </Link>
            </li>
          </ul>

          {/* ปุ่มฝั่งขวา (desktop เท่านั้น) */}
          <div className="hidden min-[1138px]:flex ml-auto gap-4">
            <Link href="/signin" className="bg-[#AF0000] text-white px-5 py-2 rounded-md text-[18px] cursor-pointer">
                  เข้าสู่ระบบ
            </Link>
            <Link href="/signup" className="bg-white text-[#AF0000] px-5 py-2 rounded-md text-[18px] border-2 border-[#AF0000]">
                สมัครสมาชิก
            </Link>
          </div>

          {/* Hamburger (แสดงเฉพาะ ≤ 1137px) */}
          <button
            className="ml-auto text-3xl text-[#AF0000] block min-[1138px]:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? "✖" : "☰"}
          </button>

          {/* Mobile menu (แสดงเฉพาะ ≤ 1137px) */}
          {open && (
            <div
              id="mobile-menu"
              className="absolute top-full left-0 w-full bg-white shadow-md flex flex-col gap-3 p-4 z-50 min-[1138px]:hidden"
            >
              <Link
                href="/"
                onClick={() => setOpen(false)}
                className={`${isActive("/") ? "text-[#AF0000] font-bold" : "text-gray-700"}`}
              >
                หน้าหลัก
              </Link>
              <Link
                href="/teachers/articles"
                onClick={() => setOpen(false)}
                className={`${isActive("/teachers/articles") ? "text-[#AF0000] font-bold" : "text-gray-700"}`}
              >
                บทความ
              </Link>
              <Link
                href="/teachers/about"
                onClick={() => setOpen(false)}
                className={`${isActive("/teachers/about") ? "text-[#AF0000] font-bold" : "text-gray-700"}`}
              >
                เกี่ยวกับเรา
              </Link>
              <Link
                href="/teachers/faq"
                onClick={() => setOpen(false)}
                className={`${isActive("/teachers/faq") ? "text-[#AF0000] font-bold" : "text-gray-700"}`}
              >
                คำถามที่พบบ่อย
              </Link>

              <div className="flex flex-col gap-2 mt-2">
                <Link href="/signin" className="bg-[#AF0000] text-white px-5 py-2 rounded-md text-[18px] cursor-pointer">
                  เข้าสู่ระบบ
                </Link>
               
                <button className="bg-white text-[#AF0000] px-5 py-2 rounded-md text-[18px] border-2 border-[#AF0000]">
                  สมัครสมาชิก
                </button>
              </div>
            </div>
          )}
        </nav>
      </Container>
    </header>
  );
}
