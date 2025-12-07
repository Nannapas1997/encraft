"use client";
import Image from "next/image";
import * as React from "react";
import { useState } from "react";

export default function processPage() {
    const MAX = 60;
    const [text, setText] = useState("");
  
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.value.length <= MAX) {
        setText(e.target.value);
      }
    };
    return (
        <>
        <div className="flex items-center justify-center bg-black text-white text-[25px] w-15 h-15 rounded-full block mx-auto mt-20">
            1
        </div>
        <p className="text-center text-[36px] mt-10">กำหนดชื่อคอร์ส</p>
        <p className="text-center text-[36px] mt-10">ไม่เป็นไรหากคุณไม่สามารถคิดชื่อที่เหมาะสมได้ในตอนนี้ 
        คุณสามารถเปลี่ยนได้ภายหลัง</p>
        <input placeholder="เช่น เรียน Photoshop CS6 จากศูนย์" maxLength={MAX}   onChange={handleChange} type="text" className="border border-2 border-[#CFCFCF] w-[890px] py-4 mx-40 block mx-auto mt-15 mb-15 focus:outline-none pl-4"  />
        <span className="absolute right-88 top-[502px] -translate-y-1/2 text-gray-400 text-sm pointer-events-none">
        {text.length}/{MAX}
      </span>
      <a href="/teachers/process-course-2">
        <div className=" mb-15 md:w-[30%] py-4 bg-black mt-16 rounded-[20px] text-center text-white text-[28px] cursor-pointer hover:bg-[#333] transition block mx-auto">
          ดำเนินการต่อ
        </div>
        </a>
        </>
    )
}