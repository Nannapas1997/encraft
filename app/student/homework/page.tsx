"use client";

import React from "react";

// Icons
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import PauseIcon from "@mui/icons-material/Pause";
import Replay10Icon from "@mui/icons-material/Replay10";
import Forward10Icon from "@mui/icons-material/Forward10";
import VolumeUpIcon from "@mui/icons-material/VolumeUp";
import SettingsIcon from "@mui/icons-material/Settings";
import FullscreenIcon from "@mui/icons-material/Fullscreen";

export default function HomeworkPage() {
  return (
    <div className="min-h-screen bg-white text-black font-sans p-6 md:p-10 flex justify-center">
      <div className="max-w-3xl w-full">

        {/* Header */}
        <h1 className="text-2xl font-semibold mb-10 text-gray-900">การบ้านข้อ 1</h1>

        {/* STEP INDICATOR */}
        <div className="mb-12 relative">
          {/* Connector line */}
          <div className="absolute top-[26px] left-[10%] right-[10%] h-[2px] bg-gray-300 hidden md:block" />

          <div className="flex flex-col md:flex-row justify-between items-center gap-8 md:gap-0 relative z-10">

            {/* STEP 1 */}
            <div className="flex flex-col items-center text-center w-full md:w-1/3">
              <div className="w-12 h-12 bg-red-600 rounded-md flex items-center justify-center text-white font-bold text-lg shadow-md">
                1
              </div>
              <p className="mt-3 text-gray-800 text-sm leading-tight">
                ฟังคำชี้แจง<br />โดยละเอียด
              </p>
            </div>

            {/* STEP 2 */}
            <div className="flex flex-col items-center text-center w-full md:w-1/3">
            <a href="/student/homework_ai">
              <div className="w-12 h-12 bg-black rounded-md flex items-center justify-center text-white font-bold text-lg shadow-md">
                2
              </div>
              <p className="mt-3 text-gray-800 text-sm leading-tight">
                ลงมือทำการบ้าน<br />จับเวลา
              </p>
            </a>
            </div>

            {/* STEP 3 */}
            <div className="flex flex-col items-center text-center w-full md:w-1/3">
              <div className="w-12 h-12 bg-black rounded-md flex items-center justify-center text-white font-bold text-lg shadow-md">
                3
              </div>
              <p className="mt-3 text-gray-800 text-sm leading-tight">
                ส่งการบ้าน
              </p>
            </div>
          </div>
        </div>

        {/* CONTENT */}
        <div className="mb-12 text-base leading-relaxed text-gray-700 text-justify tracking-[0.2px]">
          <p>
            ดีกรีดีพาร์ทเมนท์แพคเผาเที่ยงวันสต็อค วีเจโนติสเมคอัพวาไรตี้
            โพสต์เซ็นเซอร์เพนตากอนปิโตรเคม รีสอร์ต อพาร์ทเมนท์อีแต๋นโปรแกรมดีโมจิ
            แช่แข็งหมายปองแคมปัสคอมเพล็กซ์ คาแรคเตอร์เคส มหากาพย์กอมคาราโอเกะสติ๊กเกอร์
            ไรเฟิลซันตาคลอสยิว ฟอร์มอันตรกิริยาสโลว์โรการ ยอมรับโหลนขยะ คอนเทนเนอร์
            โยโย่วาซาบิแดนเซอร์ จีดีพี โฮมสต็อกสี่แยกแคนยอนเวเฟอร์ ออดิทอเรียมเบนเนอร์
            ตุ๊กบัส ภควัทคีตาสเตอริโอดีไซน์เนอร์ ภัคินกลาพารากอล์ฟซีรีส์จ็อกกี้ เทวาธิราช
            ซูชิ รากหญ้าเนิร์สเซอรี่ เอ็นเตอร์เทนไอติม แจ็กพ็อตฮัสโลแดรี่ชะบาร์บี้ คอมเมนต์
            ตัวเอง รากหญ้าจิตพิสัย ลิมิตคาร์ สเตย์วีไลน์กุมภาพันธ์ไฮแจ็ค เรซินรูมป่าพาร์
            อีหนา ไฮแจ็คหล่อฮังกรวยโดนัทคอร์รัปชั่นยิ้ม พูลวีโอพินบลูเบอร์รี่ ปิยมิตร
            นุ่นหลวงปู่ ไลฟ์ ปาร์ตี้โกะ ห่วย ทัวริสต์ซาร์ดีนเลกเชอร์ โอเคฮอตดอกราช
            บัณฑิตยสถานศิลปวัฒนธรรม อีสเตอร์ไลน์จิตพิสัยเบลอเคลื่อนย้าย
            เอ็กซ์เพรสคาสิโนอิบร อัลบั้มซูฮก ชิมทีวีโลโก้ เจี๊ยว จ็อกกี้ ควีนแล็บ
            โรแมนติค ลิมิตซิ่ง อุปการคุณกีวีหมิงฟรุตหมั่นโถว รามาธิบดีโปสเตอร์
            อาร์ลาตินดีพาร์ทเมนท์ สตาร์กวโภคาสสต็อกเคอร์ฟิว
          </p>
        </div>

        {/* VIDEO PLAYER */}
        <div className="flex justify-center mt-10">
          <div className="bg-black p-3 rounded-xl w-full max-w-2xl shadow-lg">

            {/* Video Screen */}
            <div className="bg-gray-200 rounded-lg aspect-video relative overflow-hidden flex items-center justify-center mb-3 group">

              {/* Static Mock Content */}
              <div className="text-center opacity-80 rotate-[-5deg] scale-[0.95]">
                <h2 className="text-2xl font-serif text-gray-500 mb-2">
                  Effectiveness is not...
                </h2>

                <div className="border-2 border-green-400 rounded-full w-24 h-24 mx-auto flex items-center justify-center mb-2">
                  <span className="text-black font-bold text-lg">Steps</span>
                </div>

                <div className="text-right pr-8 text-gray-600 font-serif">
                  <p>1. Recording</p>
                  <p>2. Im...</p>
                </div>
              </div>

              {/* Avatar Bottom-left */}
              <div className="absolute bottom-4 left-4 w-12 h-12 rounded-lg overflow-hidden border border-white shadow">
                <div className="w-full h-full bg-gray-500 flex items-center justify-center text-white text-xs">
                  Avatar
                </div>
              </div>

              {/* Hover Play Button */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition duration-200 bg-black/20">
                <div className="bg-white rounded-full p-3 shadow">
                  <PlayArrowIcon className="text-black" fontSize="large" />
                </div>
              </div>
            </div>

            {/* VIDEO CONTROLS */}
            <div className="flex items-center justify-between text-white px-2 pb-2 mt-10">
              <div className="flex items-center gap-4">
                <button className="hover:text-gray-300">
                  <Replay10Icon />
                </button>
                <button className="hover:text-gray-300">
                  <PlayArrowIcon />
                </button>
                <button className="hover:text-gray-300">
                  <Forward10Icon />
                </button>
                <span className="text-xs font-mono ml-1">00:00 / 05:00</span>
              </div>

              <div className="flex items-center gap-4">
                <button className="hover:text-gray-300"><VolumeUpIcon /></button>
                <button className="hover:text-gray-300"><SettingsIcon /></button>
                <button className="hover:text-gray-300"><FullscreenIcon /></button>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
