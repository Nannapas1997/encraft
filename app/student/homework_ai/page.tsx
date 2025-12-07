"use client";

import React from "react";
// Import Icons
import UploadIcon from "@mui/icons-material/Upload"; // สำหรับไอคอนอัปโหลด

export default function HomeworkPage() {
  return (
    <div className="min-h-screen bg-white text-black font-sans p-4 md:p-10 flex justify-center">
      <div className="max-w-2xl w-full flex flex-col gap-6">
        {/* Header */}
        <h1 className="text-xl font-bold text-gray-800">การบ้านข้อ 1</h1>

        {/* Stepper Section */}
        <div className="relative">
          {/* Connector Line */}
          <div className="absolute top-[24px] left-[12%] right-[12%] h-[2px] bg-gray-800 z-0" />

          <div className="flex justify-between items-start relative z-10 text-center">
            {/* Step 1: Red (Active/Done) */}
            <div className="flex flex-col items-center w-1/3">
              <div className="w-12 h-12 bg-red-600 rounded-md flex items-center justify-center text-white font-bold text-lg shadow-sm mb-2">
                1
              </div>
              <div className="text-sm text-gray-800 leading-tight">
                <p>ฟังคำชี้แจง</p>
                <p>โดยละเอียด</p>
              </div>
            </div>

            {/* Step 2: Red (Active) - เปลี่ยนเป็นสีแดงตามรูป */}
            <div className="flex flex-col items-center w-1/3">
              <div className="w-12 h-12 bg-red-600 rounded-md flex items-center justify-center text-white font-bold text-lg shadow-sm mb-2">
                2
              </div>
              <div className="text-sm text-gray-800 leading-tight">
                <p>ลงมือทำการ</p>
                <p>บ้าน | จับเวลา</p>
              </div>
            </div>

            {/* Step 3: Black (Inactive) */}
            <div className="flex flex-col items-center w-1/3">
            <a href="/student/homework_ai_2">
              <div className="w-12 h-12 bg-black rounded-md flex items-center justify-center text-white font-bold text-lg shadow-sm mb-2">
                3
              </div>
              </a>
              <div className="text-sm text-gray-800 leading-tight">
                <p>ส่งการบ้าน</p>
              </div>
            </div>
           
          </div>
        </div>

        {/* Timer Text */}
        <div className="text-right text-lg font-medium pr-2">
          เวลา 10 นาที
        </div>

        {/* Chat / Content Area */}
        <div className="border border-gray-200 rounded-lg p-6 min-h-[300px] bg-white flex flex-col gap-4 shadow-sm">
            {/* AI Message Row */}
            <div className="flex items-start gap-3">
                {/* OpenAI Logo Simulation */}
                <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center flex-shrink-0">
                    <svg viewBox="0 0 24 24" fill="white" className="w-6 h-6">
                        <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 1.6421-.9907a.75.75 0 0 0 .3667-.6548v-3.6655l3.2438 1.8687v2.9868a4.469 4.469 0 0 1-2.5181 1.5767zM7.1666 3.0523a4.463 4.463 0 0 1 2.5204-1.5793v3.0125l-3.2439 1.87v-3.711a.7483.7483 0 0 0-.3547-.6432l-1.6397-.9939.1419-.0828a4.4813 4.4813 0 0 1 2.576-.8723zm-3.376 5.865a4.4742 4.4742 0 0 1 .536-2.9888l1.6397.9942a.75.75 0 0 0 .7345.0024l3.1979-1.87v3.6631l-3.1978 1.87a.7496.7496 0 0 0-.3714.6524v1.8982l-1.6397-.9788a4.4851 4.4851 0 0 1-.8992-3.2427zm11.7259 4.1487l-3.2438-1.87v-3.6655l3.1979-1.8676a.75.75 0 0 0 .3738-.6524V3.0645l1.6397.9791a4.485 4.485 0 0 1 .8992 3.245 4.475 4.475 0 0 1-.536 2.9888l-1.6397-.9942a.75.75 0 0 0-.6911-.0024zm-2.0718 7.3732l-1.6422.9907a4.4802 4.4802 0 0 1-2.5784.8723 4.464 4.464 0 0 1-2.5205-1.5793v-3.0125l3.2439-1.87v3.711a.7476.7476 0 0 0 .3547.6432l1.6397.9939-.142.0828-.1552-.232zM12 11.1345l-1.6193.9351v-1.9213l1.6193-.9351 1.6193.9351v1.9213L12 11.1345z"/>
                    </svg>
                </div>
                
                {/* Bubble */}
                <div className="flex items-end gap-2">
                    <div className="border border-red-500 rounded-lg px-4 py-2 bg-white shadow-sm">
                        <p className="font-bold text-gray-900">มีอะไรให้ทางเราช่วยไหมคะ ?</p>
                    </div>
                    <span className="text-gray-500 text-xs mb-1">11:01</span>
                </div>
            </div>
        </div>

        {/* Upload Area */}
        <div className="border-2 border-dashed border-red-400 bg-red-50 rounded-xl h-48 flex flex-col items-center justify-center relative cursor-pointer hover:bg-red-100 transition-colors">
            {/* Upload Icon */}
            <div className="mb-4">
                <UploadIcon sx={{ fontSize: 48, color: '#ef4444' }} />
            </div>
            
            {/* Main Text */}
            <h2 className="text-2xl font-medium text-black mb-2">
                ลากแล้ววางไฟล์การบ้าน
            </h2>

            {/* Sub Text (Bottom Left) */}
            <div className="absolute bottom-4 left-4 text-gray-700 text-sm">
                สกุลไฟล์ที่ยอมรับ : jpg, png, pdf,
            </div>
        </div>

      </div>
    </div>
  );
}