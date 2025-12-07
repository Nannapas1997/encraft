"use client";

import React from "react";
// Import Icons
import CheckIcon from "@mui/icons-material/Check"; // สำหรับเครื่องหมายถูก
import ReplyIcon from "@mui/icons-material/Reply"; // สำหรับปุ่มย้อนกลับ

export default function HomeworkPage() {
  return (
    <div className="min-h-screen bg-white text-black font-sans p-4 md:p-10 flex justify-center pb-24">
      <div className="max-w-2xl w-full flex flex-col gap-8">
        {/* Header */}
        <h1 className="text-xl font-bold text-gray-800">การบ้านข้อ 1</h1>

        {/* Stepper Section (All Red) */}
        <div className="relative">
          {/* Connector Line */}
          <div className="absolute top-[24px] left-[10%] right-[10%] h-[2px] bg-gray-800 z-0 hidden md:block" />

          <div className="flex justify-between items-start relative z-10 text-center gap-4">
            {/* Step 1 */}
            <div className="flex flex-col items-center w-1/3">
              <div className="w-12 h-12 bg-red-600 rounded-md flex items-center justify-center text-white font-bold text-lg shadow-sm mb-3">
                1
              </div>
              <div className="text-sm text-gray-800 leading-tight">
                <p>ฟังคำชี้แจง</p>
                <p>โดยละเอียด</p>
              </div>
            </div>
            {/* Step 2 */}
            <div className="flex flex-col items-center w-1/3">
              <div className="w-12 h-12 bg-red-600 rounded-md flex items-center justify-center text-white font-bold text-lg shadow-sm mb-3">
                2
              </div>
              <div className="text-sm text-gray-800 leading-tight">
                <p>ลงมือทำการ</p>
                <p>บ้าน | จับเวลา</p>
              </div>
            </div>
            {/* Step 3 */}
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

        {/* Time Heading */}
        <div className="text-left">
           <h2 className="text-3xl md:text-4xl text-black font-normal">
             ใช้เวลาในการทำการบ้าน 6:30 นาที
           </h2>
        </div>

        {/* Result Card */}
        <div className="border border-gray-100 rounded-[24px] p-8 md:p-12 shadow-[0_4px_20px_rgba(0,0,0,0.03)] bg-white flex flex-col items-center text-center">
            {/* Check Icon Circle */}
            <div className="w-24 h-24 bg-black rounded-full flex items-center justify-center mb-6">
                <CheckIcon sx={{ fontSize: 60, color: '#ef4444' }} /> {/* สีแดง */}
            </div>

            {/* Correct Text */}
            <h3 className="text-3xl font-medium text-black mb-10">
                คำตอบถูกต้อง
            </h3>

            {/* Answer Content */}
            <div className="w-full text-left">
                <h4 className="text-lg font-bold mb-4 text-gray-800">เฉลย ข้ออัตนัย</h4>
                <p className="text-sm md:text-base text-gray-600 leading-loose text-justify">
                    ดีกรีดีพาร์ทเมนท์แพดเผาเที่ยงวันสต็อค วีเจโนติสเมคอัพวาไรตี้ โพสต์เซ็นเซอร์เพนตากอน
                    ปิโตรเคมรีสอร์ตอพาร์ทเมนท์อพาร์ทเมนท์อีแต๋นโปรแกรมดีโมจิ แช่แข็งหมายปองแคมปัส
                    คอมเพล็กซ์ คาแรคเตอร์เคส มหากาสะกอมคาราโอเกะสติ๊กเกอร์ ไรเฟิลซันตาคลอสยิว
                    ฟอร์มอันตรกิริยาสโลว์โรการ ยอมรับโหลนขยะ คอนเทนเนอร์ โยโย่วาซาบิแดนเซอร์
                    จีดีพี โฮมสต็อกสี่แยกแคนยอนเวเฟอร์ ออดิทอเรียมแบนเนอร์ตุ๊กบัส
                    ภควัทคีตาสเตอริโอดีไซน์เนอร์ ภัคินกลาพารากอล์ฟซีรีส์จ็อกกี้ เทวาธิราช ซูชิ ราก
                </p>
            </div>
        </div>

        {/* Chat / Introduction Content Card */}
        <div className="border border-gray-100 rounded-[24px] p-6 bg-white shadow-[0_4px_20px_rgba(0,0,0,0.03)] relative h-64">
            {/* Top Right Label */}
            <div className="absolute top-4 right-6 text-gray-500 text-sm">
                เนื้อหาในบทนำ
            </div>

            {/* Chat UI */}
            <div className="flex items-start gap-3 mt-8">
                {/* AI Avatar */}
                <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center flex-shrink-0">
                    <svg viewBox="0 0 24 24" fill="white" className="w-6 h-6">
                        <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 1.6421-.9907a.75.75 0 0 0 .3667-.6548v-3.6655l3.2438 1.8687v2.9868a4.469 4.469 0 0 1-2.5181 1.5767zM7.1666 3.0523a4.463 4.463 0 0 1 2.5204-1.5793v3.0125l-3.2439 1.87v-3.711a.7483.7483 0 0 0-.3547-.6432l-1.6397-.9939.1419-.0828a4.4813 4.4813 0 0 1 2.576-.8723zm-3.376 5.865a4.4742 4.4742 0 0 1 .536-2.9888l1.6397.9942a.75.75 0 0 0 .7345.0024l3.1979-1.87v3.6631l-3.1978 1.87a.7496.7496 0 0 0-.3714.6524v1.8982l-1.6397-.9788a4.4851 4.4851 0 0 1-.8992-3.2427zm11.7259 4.1487l-3.2438-1.87v-3.6655l3.1979-1.8676a.75.75 0 0 0 .3738-.6524V3.0645l1.6397.9791a4.485 4.485 0 0 1 .8992 3.245 4.475 4.475 0 0 1-.536 2.9888l-1.6397-.9942a.75.75 0 0 0-.6911-.0024zm-2.0718 7.3732l-1.6422.9907a4.4802 4.4802 0 0 1-2.5784.8723 4.464 4.464 0 0 1-2.5205-1.5793v-3.0125l3.2439-1.87v3.711a.7476.7476 0 0 0 .3547.6432l1.6397.9939-.142.0828-.1552-.232zM12 11.1345l-1.6193.9351v-1.9213l1.6193-.9351 1.6193.9351v1.9213L12 11.1345z"/>
                    </svg>
                </div>
                
                {/* Bubble */}
                <div className="flex items-end gap-2">
                    <div className="border border-red-500 rounded-lg px-4 py-2 bg-white shadow-sm">
                        <p className="font-bold text-gray-900 text-sm">มีอะไรให้ทางเราช่วยไหมคะ ?</p>
                    </div>
                    <span className="text-gray-500 text-xs mb-1">11:01</span>
                </div>
            </div>
        </div>

        {/* Floating/Fixed Bottom Button */}
        <div className="flex justify-end mt-4">
            <button className="bg-black hover:bg-gray-800 text-white px-6 py-2 rounded-lg flex items-center gap-2 transition-colors">
                <ReplyIcon className="transform scale-x-[-1]" /> {/* กลับด้านไอคอนให้เหมือนลูกศรย้อนกลับ */}
                <span>ย้อนกลับ</span>
            </button>
        </div>

      </div>
    </div>
  );
}