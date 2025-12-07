"use client";
import Image from "next/image";
import * as React from "react";
import { useState } from "react";
export default function processCourse3Page() {
    const [requirements, setRequirements] = useState<string[]>([""]);

  const handleAddInput = () => {
    setRequirements([...requirements, ""]);
  };

  const handleChange = (index: number, value: string) => {
    const newReqs = [...requirements];
    newReqs[index] = value;
    setRequirements(newReqs);
  };
    return (
        <>
        <a href="/teachers/process-course-2"><Image src="/back-2.svg" alt="back" width="40" height="40" className="mt-14 ml-14" /></a>
        <div className="flex items-center justify-center bg-black text-white text-[25px] w-15 h-15 rounded-full block mx-auto mt-20">
                3
            </div>
            <p className="text-center text-[36px] mt-10">ความต้องการหรือข้อกำหนดเบื้องต้นสำหรับการเรียน</p>
            <p className="text-center text-[36px]">หลักสูตรของคุณมีอะไรบ้าง</p>
            <div className="mt-10">
      {requirements.map((req, index) => (
        <input
          key={index}
          value={req}
          onChange={(e) => handleChange(index, e.target.value)}
          placeholder="ตัวอย่าง : ไม่จำเป็นต้องมีประสบการณ์การเขียนโปรแกรมก็เรียนได้"
          type="text"
          className="border border-2 border-[#CFCFCF] w-[890px] py-4 mx-40 block mx-auto mt-4 focus:outline-none pl-4"
        />
      ))}

      <p
        onClick={handleAddInput}
        className="text-red-500 font-semibold ml-80 mt-3 cursor-pointer hover:underline text-[20px]"
      >
        + เพิ่มข้อกำหนด
      </p>
    </div>
    <a href="/teachers/process-course-4">
      <div className=" mb-15 md:w-[30%] py-4 bg-black mt-16 rounded-[20px] text-center text-white text-[28px] cursor-pointer hover:bg-[#333] transition block mx-auto">
          ดำเนินการต่อ
        </div>
    </a>
       
        </>
    )
}