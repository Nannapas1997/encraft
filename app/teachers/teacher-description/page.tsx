"use client";
import Image from "next/image";
import * as React from "react";
import Radio from "@mui/material/Radio";
import RadioGroup from "@mui/material/RadioGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormControl from "@mui/material/FormControl";

export default function TeacherPage() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 min-h-screen overflow-hidden">
      {/* 📸 ฝั่งซ้าย - รูป */}
      <div className="flex  items-center bg-white">
        <Image
          src="/teacher.svg"
          alt="teacher"
          width={600}
          height={800}
          className="object-contain max-w-full h-auto"
          priority
        />
      </div>

      {/* 📝 ฝั่งขวา - ฟอร์ม */}
      <div className="flex flex-col justify-start px-10 md:px-20 py-20">
        {/* ปุ่มย้อนกลับ */}
        <Image
          src="/back.svg"
          alt="back"
          width={30}
          height={30}
          className="cursor-pointer mb-10"
        />

        <p className="text-[32px] font-semibold">สร้างหลักสูตร</p>
        <p className="text-[28px] mt-4">
          คุณมีผู้ชมที่จะแบ่งปันหลักสูตรของคุณให้ดูหรือไม่ ?
        </p>

        {/* 🔘 กลุ่มปุ่มเลือก */}
        <FormControl className="mt-10">
          <RadioGroup defaultValue="none" name="teacher-options">
            {[
              { value: "none", label: "ไม่ในขณะนี้" },
              { value: "few", label: "ฉันมีผู้ติดตามน้อย" },
              { value: "many", label: "ฉันมีผู้ติดตามเยอะ" },
            ].map((item) => (
              <div
                key={item.value}
                className="mt-6 border-2 border-[#FF0000] rounded-[10px] py-2 px-8 flex items-center"
              >
                <FormControlLabel
                  value={item.value}
                  control={
                    <Radio
                      sx={{
                        "& .MuiSvgIcon-root": {
                          fontSize: 30,
                          color: "#FF0000",
                        },
                      }}
                    />
                  }
                  label={item.label}
                  slotProps={{
                    typography: { sx: { fontSize: "22px", ml: 2 } },
                  }}
                  sx={{ gap: 1.5 }}
                />
              </div>
            ))}
          </RadioGroup>
        </FormControl>

        {/* ปุ่มดำเนินการต่อ */}
        <a href="/teachers/process-course">
        <div className="w-full md:w-[100%] py-4 bg-black mt-16 rounded-[20px] text-center text-white text-[28px] cursor-pointer hover:bg-[#333] transition">
          ดำเนินการต่อ
        </div>
        </a>
        
      </div>
    </div>
  );
}
