"use client";

import { Container } from "@mui/material";
import Image from "next/image";

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <div className="relative w-full h-[300px] sm:h-[400px] lg:h-[500px]">
        <Image
          src="/sneaker.svg"
          alt="sneaker"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 flex flex-col justify-center px-6 sm:px-12">
          <p className="text-white text-3xl sm:text-5xl font-bold">เกี่ยวกับเรา</p>
          <div className="flex items-center text-white text-lg sm:text-2xl mt-2">
            <span>หน้าหลัก</span>
            <Image
              src="/Arrow.svg"
              width={30}
              height={30}
              alt="arrow"
              className="mx-3"
            />
            <span>เกี่ยวกับเรา</span>
          </div>
        </div>
      </div>

      <Container maxWidth="lg" className="mt-10 sm:mt-16">
        {/* Section 1 */}
        <p className="text-3xl sm:text-5xl font-bold">เราคือใคร ?</p>
        <p className="text-3xl sm:text-5xl font-bold mt-3">
          ศูนย์การเรียนรู้ใหม่ <span className="relative inline-block">
            เหมาะกับ GEN Z
          </span>
          <Image
            src="/line-red.svg"
            width={200}
            height={80}
            alt="line-red"
            className="mx-auto sm:mx-0 w-1/2 sm:w-1/4 object-contain relative lg:left-120 md:left-120"
          />
         
        </p>
        <p className="mt-5 text-lg sm:text-2xl leading-relaxed max-w-3xl">
          อ่อนด้อยซังเต รีไซเคิลโก๊ะเซี้ยวเช็งเม้งอ่อนด้อย
          โกเต็กซ์คีตปฏิภาณจ๊อกกี้ฮันนีมูนดีพาร์ตเมนท์
          รองรับเอาท์ เซอร์วิสอิส รชนซีเนียร์ เบบี้ บูติกโฟม
          แฟรี เยอร์บีร่าการันตีโปรเจ็คอิ์แคม ปัสคอนแท็คส
          ปอร์ต วอล์กซาตาน ออดิทอเรียม์
        </p>

        {/* รูป */}
        <div className="mt-8 flex flex-col sm:flex-row gap-6">
          <Image
            src="/woman.svg"
            width={500}
            height={500}
            alt="woman"
            className="mx-auto sm:mx-0 w-2/3 sm:w-1/2 object-contain"
          />
        </div>

        <div className="mt-8 flex flex-col sm:flex-row gap-6">
          <Image
            src="/red-girl.svg"
            width={500}
            height={500}
            alt="red-girl"
            className="mx-auto sm:mx-0 w-2/3 sm:w-1/2 object-contain"
          />
          <p className="text-lg sm:text-2xl leading-relaxed max-w-3xl mx-auto sm:mx-0">
            อ่อนด้อยซังเต รีไซเคิลโก๊ะเซี้ยวเช็งเม้งอ่อนด้อย โกเต็กซ์คีตปฏิภาณจ๊อกกี้
            ฮันนีมูนดีพาร์ตเมนท์ รองรับเอาท์ เซอร์วิสอิส รชนซีเนียร์ เบบี้ บูติกโฟม
            แฟรี เยอร์บีร่าการันตีโปรเจ็คอิ์แคม ปัสคอนแท็คส ปอร์ต วอล์กซาตาน ออดิทอเรียม์
          </p>
        </div>
      </Container>

      {/* สถิติการ์ด */}
      <div className="w-full bg-black py-10 mt-16">
        <div className="flex flex-col sm:flex-row justify-center gap-8">
          {/* การ์ดใบที่ 1 */}
          <div className="w-64 h-80 bg-white shadow-lg rounded-2xl flex flex-col items-center justify-center block mx-auto">
            <img src="/student2.svg" alt="student" className="w-32 h-32 object-contain" />
            <p className="text-red-600 text-4xl font-bold mt-3">3,000 ↑</p>
            <p className="text-red-600 text-lg font-bold text-center">
              นักเรียนที่<br />สมัครเรียน
            </p>
          </div>
          {/* การ์ดใบที่ 2 */}
          <div className="w-64 h-80 bg-white shadow-lg rounded-2xl flex flex-col items-center justify-center block mx-auto">
            <img src="/flag.svg" alt="flag" className="w-32 h-32 object-contain" />
            <p className="text-red-600 text-4xl font-bold mt-3">15 ↑</p>
            <p className="text-red-600 text-lg font-bold text-center">
              ประเทศที่<br />มาสมัครเรียน
            </p>
          </div>
        </div>
      </div>

      <Container maxWidth="lg" className="mt-16">
        <p className="text-3xl sm:text-5xl font-bold text-center">เป้าหมายของเรา</p>
        <p className="mt-5 text-lg sm:text-2xl leading-relaxed max-w-3xl mx-auto text-center">
          อ่อนด้อยซังเต รีไซเคิลโก๊ะเซี้ยวเช็งเม้งอ่อนด้อย โกเต็กซ์คีตปฏิภาณจ๊อกกี้
          ฮันนีมูนดีพาร์ตเมนท์ รองรับเอาท์ เซอร์วิสอิส รชนซีเนียร์ เบบี้ บูติกโฟม
          แฟรี เยอร์บีร่าการันตีโปรเจ็คอิเหนาดีลเลอร์ สติกเกอร์แคมปัสคอนแท็คสปอร์ต วอล์กซาตาน ออดิทอเรียม์
        </p>
        <Image
          src="/dok.svg"
          width={500}
          height={500}
          alt="dok"
          className="block mx-auto mt-8 w-2/3 sm:w-1/2 object-contain mb-3"
        />
      </Container>
    </>
  );
}
