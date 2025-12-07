"use client";
import { useState, useEffect } from "react";
import Image from "next/image";

export default function FAQPage() {
  const allQuestions = [
    { q: "โตเกียวทาวเวอร์สูงกี่เมตร ?", a: "ตอบ: โตเกียวทาวเวอร์สูงประมาณ 333 เมตร" },
    { q: "ประเทศญี่ปุ่นมีเกาะกี่เกาะ ?", a: "ตอบ: ประมาณ 6,800 เกาะ" },
    { q: "เทือกเขาสูงที่สุดในญี่ปุ่นคือ ?", a: "ตอบ: ฟูจิซัง (ภูเขาไฟฟูจิ)" },
    { q: "ซูชิถือกำเนิดมาจากไหน ?", a: "ตอบ: ประเทศญี่ปุ่น" },
    { q: "การ์ตูนญี่ปุ่นเรียกว่า ?", a: "ตอบ: มังงะ (Manga)" },
  ];

  const [questions, setQuestions] = useState<typeof allQuestions>([]);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  // ✅ ทำการสุ่มฝั่ง client เพื่อแก้ Hydration error
  useEffect(() => {
    const random = [...allQuestions].sort(() => 0.5 - Math.random()).slice(0, 5);
    setQuestions(random);
  }, []);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <>
      {/* ===== ส่วนหัว Hero Section ===== */}
      <div className="relative w-full h-64 md:h-80">
        {/* พื้นหลัง */}
        <Image
          src="/faq.svg" // เปลี่ยนเป็นภาพพื้นหลังที่ต้องการ
          alt="faq"
          fill
          className="object-cover"
          priority
        />
        {/* Overlay ดำบาง ๆ ช่วยให้อ่านข้อความง่ายขึ้น (ลบได้ถ้าไม่อยากให้มืด) */}
        <div className="absolute inset-0 bg-black/30"></div>

        {/* ข้อความและ breadcrumb */}
        <div className="absolute inset-0 flex flex-col justify-center pl-10 text-white">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">คำถามที่พบบ่อย</h1>
          <div className="flex items-center space-x-1 text-lg">
            <span>หน้าหลัก</span>
            <Image
              src="/Arrow.svg"
              width={20}
              height={20}
              alt="arrow"
              className="inline-block mx-1"
            />
            <span className="text-white/90">คำถามที่พบบ่อย</span>
          </div>
        </div>
      </div>

      {/* ===== ช่อง search ===== */}
      <div className="relative w-full max-w-[650px] mx-auto mt-8 sm:mt-12 md:mt-16 px-4 sm:px-6">
            <input
              type="search"
              name="search"
              id="search"
              placeholder="ค้นหา..."
              className="
      w-full
      h-12 sm:h-14
      rounded-full
      bg-white
      shadow-[inset_0_0_4px_2px_rgba(0,0,0,0.02)]
      pr-12
      pl-5
      text-base
      focus:outline-none
    "
            />
            <Image
              src="/search.svg"
              alt="search"
              width={24}
              height={24}
              className="

       absolute
      right-10
      top-1/2 -translate-y-1/2
      w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7
    "
            />
          </div>

      {/* ===== FAQ Accordion ===== */}
      <div className="max-w-2xl mx-auto mt-10 space-y-3">
        {questions.map((item, index) => (
          <div key={index} className="bg-red-600 text-white rounded-lg last:mb-10">
            <button
              className="w-full flex justify-between items-center px-5 py-3 font-medium focus:outline-none"
              onClick={() => toggleAccordion(index)}
            >
              <span>{index + 1}. {item.q}</span>
              <svg
                className={`w-5 h-5 transform transition-transform duration-300 ${
                  openIndex === index ? "rotate-180" : ""
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {openIndex === index && (
              <div className="px-5 pb-3 bg-white text-black rounded-b-lg">
                {item.a}
              </div>
            )}
          </div>
        ))}
      </div>
    </>
  );
}
