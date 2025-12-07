"use client";

import React from "react";

export default function HomeworkPage2() {
  return (
    <div className="min-h-screen bg-white text-black font-sans p-4 md:p-10 flex justify-center">
      <div className="max-w-2xl w-full flex flex-col gap-10">
        {/* Header */}
        <h1 className="text-xl font-bold text-gray-800">การบ้านข้อ 1</h1>

        {/* Stepper Section */}
        <div className="relative">
          {/* Connector Line */}
          <div className="absolute top-[24px] left-[10%] right-[10%] h-[2px] bg-gray-800 z-0 hidden md:block" />

          <div className="flex justify-between items-start relative z-10 text-center gap-4">
            {/* Step 1: Red */}
            <div className="flex flex-col items-center w-1/3">
              <div className="w-12 h-12 bg-red-600 rounded-md flex items-center justify-center text-white font-bold text-lg shadow-sm mb-3">
                1
              </div>
              <div className="text-sm text-gray-800 leading-tight">
                <p>ฟังคำชี้แจง</p>
                <p>โดยละเอียด</p>
              </div>
            </div>

            {/* Step 2: Red */}
            <div className="flex flex-col items-center w-1/3">
              <div className="w-12 h-12 bg-red-600 rounded-md flex items-center justify-center text-white font-bold text-lg shadow-sm mb-3">
                2
              </div>
              <div className="text-sm text-gray-800 leading-tight">
                <p>ลงมือทำการ</p>
                <p>บ้าน | จับเวลา</p>
              </div>
            </div>

            {/* Step 3: Red */}
            <div className="flex flex-col items-center w-1/3">
              <div className="w-12 h-12 bg-red-600 rounded-md flex items-center justify-center text-white font-bold text-lg shadow-sm mb-3">
                3
              </div>
              <div className="text-sm text-gray-800 leading-tight">
                <p>ส่งการบ้าน</p>
              </div>
            </div>
          </div>
        </div>

        {/* Time Text Label */}
        <div className="text-left mt-2">
           <h2 className="text-3xl md:text-4xl text-black font-normal">
             ใช้เวลาในการทำการบ้าน 6:30 นาที
           </h2>
        </div>

        {/* Answer Box Area */}
        <div className="border border-gray-200 rounded-[32px] h-[400px] flex flex-col items-center justify-center shadow-[0_2px_8px_rgba(0,0,0,0.05)] bg-white">
            {/* Text Content */}
            <a href="/student/answer">
            <div className="text-3xl md:text-4xl text-black mb-8 tracking-wide">
                คำตอบ . . .
            </div>
            </a>
            
            
            {/* Loading/Arc Symbol */}
            {/* ใช้ SVG วาดเส้นโค้งให้เหมือนในรูป (ลักษณะคล้ายวงเล็บเปิด หรือตัว C) */}
            <div className="w-8 h-8 md:w-10 md:h-10">
                <svg viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path 
                        d="M 35 10 A 18 18 0 0 0 35 40" 
                        stroke="black" 
                        strokeWidth="4" 
                        strokeLinecap="round" 
                    />
                </svg>
            </div>
        </div>

      </div>
    </div>
  );
}