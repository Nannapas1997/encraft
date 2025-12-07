"use client";
import Image from "next/image";

export default function SigninPage() {
  return (
    <div className="flex min-h-screen overflow-hidden">
      {/* ฝั่งซ้าย - พื้นหลังรูป */}
      <div className="relative w-1/2 h-screen">
        <Image
          src="/bg-02.svg"
          alt="Background"
          fill
          className="object-cover"
          priority
        />
      </div>

      {/* ฝั่งขวา - ฟอร์มดำ */}
      <div className="flex w-1/2 h-screen bg-black items-center justify-center">
        <div className="w-[350px] flex flex-col text-white space-y-6">
          <h1 className="text-2xl font-semibold text-center">เข้าสู่ระบบ</h1>

          {/* ช่องกรอก */}
          <input
            type="email"
            placeholder="กรุณากรอกอีเมล"
            className="bg-white text-black rounded-md px-4 py-2 w-full"
          />
          <input
            type="password"
            placeholder="กรุณากรอกรหัสผ่าน"
            className="bg-white text-black rounded-md px-4 py-2 w-full"
          />

          {/* remember me */}
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center space-x-2">
              <input type="checkbox" />
              <span>จดจำไว้ในระบบ</span>
            </label>
            <a href="#" className="text-gray-300 hover:text-white">
              ลืมรหัสผ่าน?
            </a>
          </div>

          {/* ปุ่มเข้าสู่ระบบ */}
          <button className="bg-[#E50613] hover:bg-red-700 text-white py-2 rounded-md font-semibold">
            เข้าสู่ระบบ
          </button>

          {/* ลิงก์สมัคร */}
          <p className="text-center text-sm text-gray-400">
            หากคุณยังไม่มีบัญชี สามารถสร้างได้ที่นี่{" "}
            <a href="/signup" className="text-[#E50613] hover:underline">
              สร้างบัญชีผู้ใช้
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
