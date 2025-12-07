"use client";
import Image from "next/image";
import { Rating } from "@mui/material";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import VisibilityIcon from "@mui/icons-material/Visibility";
import GroupsIcon from "@mui/icons-material/Groups";

export default function TeacherPage() {
    return (
        <>
        <div className="bg-[#D9D9D9] w-full h-fit">
          <p className="px-16 pt-10 pb-2 text-[30px] font-bold">คอร์สเรียนทั้งหมด</p>
          <p className="px-16 pt-5 pb-15 text-[20px] font-light">พบกับคอร์สเรียนที่จะช่วยพัฒนาทักษะและการเรียนรู้ ที่คุณสามารถค้นหาได้ตามที่คุณต้องการ</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-15        ">
  
  {/* 📌 Card 1 */}
  <div className="shadow-md rounded-xl overflow-hidden bg-white border hover:-translate-y-1 hover:shadow-lg transition-all cursor-pointer">
    <div className="relative w-full h-[180px]">
      <Image src="/lawyer.svg" alt="lawyer" fill className="object-cover" />
    </div>
    <div className="p-4">
      <div className="text-gray-500 text-sm flex gap-4 mb-1">
        <span className="flex items-center gap-1">
          <AccessTimeIcon fontSize="small" /> 40 บทเรียน
        </span>
        <span className="flex items-center gap-1">
          <VisibilityIcon fontSize="small" /> 20ชม. 15น.
        </span>
        <span className="flex items-center gap-1">
          <GroupsIcon fontSize="small" /> 50 คน
        </span>
      </div>

      <h4 className="font-semibold text-[15px] leading-tight line-clamp-2 mt-1">
        วิชากฎหมายมาตราที่ 72–128
      </h4>

      <div className="flex items-center gap-2 mt-1">
        <Rating value={4} size="small" readOnly />
        <p className="text-gray-500 text-xs">(50)</p>
      </div>

      <div className="flex justify-between items-center mt-3">
        <div className="flex items-center gap-2">
          <Image src="/teacher2.png" alt="teacher" width={24} height={24} className="rounded-full" />
          <p className="text-sm text-gray-700">อาจารย์อ้น</p>
        </div>
        <p className="font-bold text-gray-800">5,900 บาท</p>
      </div>
    </div>
  </div>

  {/* 📌 Card 2 (แสดงคู่กัน) */}
  <div className="shadow-md rounded-xl overflow-hidden bg-white border hover:-translate-y-1 hover:shadow-lg transition-all cursor-pointer">
    <div className="relative w-full h-[180px]">
      <Image src="/decide.svg" alt="lawyer2" fill className="object-cover" />
    </div>
    <div className="p-4">
      <div className="text-gray-500 text-sm flex gap-4 mb-1">
        <span className="flex items-center gap-1">
          <AccessTimeIcon fontSize="small" /> 50 บทเรียน
        </span>
        <span className="flex items-center gap-1">
          <VisibilityIcon fontSize="small" /> 25ชม. 10น.
        </span>
        <span className="flex items-center gap-1">
          <GroupsIcon fontSize="small" /> 40 คน
        </span>
      </div>

      <h4 className="font-semibold text-[15px] leading-tight line-clamp-2 mt-1">
        วิชากฎหมายมาตราที่ 129–201
      </h4>

      <div className="flex items-center gap-2 mt-1">
        <Rating value={5} size="small" readOnly />
        <p className="text-gray-500 text-xs">(50)</p>
      </div>

      <div className="flex justify-between items-center mt-3">
        <div className="flex items-center gap-2">
          <Image src="/teacher2.png" alt="teacher" width={24} height={24} className="rounded-full" />
          <p className="text-sm text-gray-700">อาจารย์อ้น</p>
        </div>
        <p className="font-bold text-gray-800">5,900 บาท</p>
      </div>
    </div>
  </div>
  {/* 📌 Card 1 */}
  <div className="shadow-md rounded-xl overflow-hidden bg-white border hover:-translate-y-1 hover:shadow-lg transition-all cursor-pointer">
    <div className="relative w-full h-[180px]">
      <Image src="/lawyer.svg" alt="lawyer" fill className="object-cover" />
    </div>
    <div className="p-4">
      <div className="text-gray-500 text-sm flex gap-4 mb-1">
        <span className="flex items-center gap-1">
          <AccessTimeIcon fontSize="small" /> 40 บทเรียน
        </span>
        <span className="flex items-center gap-1">
          <VisibilityIcon fontSize="small" /> 20ชม. 15น.
        </span>
        <span className="flex items-center gap-1">
          <GroupsIcon fontSize="small" /> 50 คน
        </span>
      </div>

      <h4 className="font-semibold text-[15px] leading-tight line-clamp-2 mt-1">
        วิชากฎหมายมาตราที่ 72–128
      </h4>

      <div className="flex items-center gap-2 mt-1">
        <Rating value={5} size="small" readOnly />
        <p className="text-gray-500 text-xs">(50)</p>
      </div>

      <div className="flex justify-between items-center mt-3">
        <div className="flex items-center gap-2">
          <Image src="/teacher2.png" alt="teacher" width={24} height={24} className="rounded-full" />
          <p className="text-sm text-gray-700">อาจารย์อ้น</p>
        </div>
        <p className="font-bold text-gray-800">5,900 บาท</p>
      </div>
    </div>
  </div>

  {/* 📌 Card 2 (แสดงคู่กัน) */}
  <div className="shadow-md rounded-xl overflow-hidden bg-white border hover:-translate-y-1 hover:shadow-lg transition-all cursor-pointer">
    <div className="relative w-full h-[180px]">
      <Image src="/decide.svg" alt="lawyer2" fill className="object-cover" />
    </div>
    <div className="p-4">
      <div className="text-gray-500 text-sm flex gap-4 mb-1">
        <span className="flex items-center gap-1">
          <AccessTimeIcon fontSize="small" /> 50 บทเรียน
        </span>
        <span className="flex items-center gap-1">
          <VisibilityIcon fontSize="small" /> 25ชม. 10น.
        </span>
        <span className="flex items-center gap-1">
          <GroupsIcon fontSize="small" /> 40 คน
        </span>
      </div>

      <h4 className="font-semibold text-[15px] leading-tight line-clamp-2 mt-1">
        วิชากฎหมายมาตราที่ 129–201
      </h4>

      <div className="flex items-center gap-2 mt-1">
        <Rating value={5} size="small" readOnly />
        <p className="text-gray-500 text-xs">(50)</p>
      </div>

      <div className="flex justify-between items-center mt-3">
        <div className="flex items-center gap-2">
          <Image src="/teacher2.png" alt="teacher" width={24} height={24} className="rounded-full" />
          <p className="text-sm text-gray-700">อาจารย์อ้น</p>
        </div>
        <p className="font-bold text-gray-800">5,900 บาท</p>
      </div>
    </div>
  </div>

</div>



        </>
    );
}