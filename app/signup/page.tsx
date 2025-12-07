"use client";
import Image from "next/image";
import * as React from "react";
import Radio from "@mui/material/Radio";
import RadioGroup from "@mui/material/RadioGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormControl from "@mui/material/FormControl";

export default function SignupPage() {
  const [selectedRole, setSelectedRole] = React.useState<string>("");

  // รายการ checkbox เฉพาะของนักเรียน
  const studentOptions = [
    "AI",
    "กฎหมาย",
    "สอบเป็นทนาย",
    "สอบเป็นผู้พิพากษา",
    "ภาษาอังกฤษ",
    "ภาษาจีน",
  ];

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

      {/* ฝั่งขวา - ฟอร์ม */}
      <div className="flex w-1/2 h-screen bg-black items-center justify-center">
        <div className="w-[350px] flex flex-col text-white space-y-6">
          <h1 className="text-2xl font-semibold text-center">สมัครสมาชิก</h1>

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
          <input
            type="password"
            placeholder="กรุณายืนยันรหัสผ่าน"
            className="bg-white text-black rounded-md px-4 py-2 w-full"
          />

          {/* RadioGroup เลือกบทบาท */}
          <FormControl>
            <RadioGroup
              row
              name="role"
              value={selectedRole}
              onChange={(e) => setSelectedRole(e.target.value)}
            >
              <FormControlLabel
                value="student"
                control={
                  <Radio
                    sx={{
                      color: "#E53935",
                      "&.Mui-checked": { color: "#E53935" },
                    }}
                  />
                }
                label="นักเรียน"
              />
              <FormControlLabel
                value="teacher"
                control={
                  <Radio
                    sx={{
                      color: "#E53935",
                      "&.Mui-checked": { color: "#E53935" },
                    }}
                  />
                }
                label="ผู้สอน"
              />
            </RadioGroup>
          </FormControl>

          {/* ✅ แสดง checkbox เฉพาะเมื่อเลือกนักเรียน */}
          {selectedRole === "student" && (
            <div className="space-y-2 mt-2">
              {studentOptions.map((opt) => (
                <label key={opt} className="flex items-center space-x-2">
                  <input type="checkbox" className="accent-[#E50613]" />
                  <span>{opt}</span>
                </label>
              ))}
            </div>
          )}

          {/* remember me */}
          <div className="flex items-center justify-between text-sm mt-2">
            <label className="flex items-center space-x-2">
              <input type="checkbox" />
              <span>จดจำไว้ในระบบ</span>
            </label>
            <a href="#" className="text-gray-300 hover:text-white">
              ลืมรหัสผ่าน?
            </a>
          </div>

          {/* ปุ่มสมัคร */}
          <a
            href="/teachers/teacher"
            className="block"
          >
            <span className="bg-[#E50613] hover:bg-red-700 text-white py-2 rounded-md font-semibold flex justify-center cursor-pointer transition">
              สมัครสมาชิก
            </span>
          </a>

          {/* ลิงก์เข้าสู่ระบบ */}
          <p className="text-center text-sm text-gray-400">
            หากคุณมีบัญชีอยู่แล้ว สามารถเข้าสู่ระบบได้{" "}
            <a href="/signin" className="text-[#E50613] hover:underline">
              ที่นี่
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
