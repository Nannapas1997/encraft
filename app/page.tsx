"use client";
import React, { useState } from "react";
import Image from "next/image";
import { Container } from "@mui/material";

export default function Home() {
  const [activePage, setActivePage] = useState(1);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const testimonials = [
    { name: "นายโชติช่วง ชัชวาล", title: "ทนาย", quote: "อาจารย์อั๋นสอนดีมากเลยครับ ผมไม่เสียใจเลยที่จ่ายค่าเรียนไป", image: "/test.svg" },
    { name: "นางสาวสมใจ ใจดี", title: "นักกฎหมาย", quote: "เรียนกับอาจารย์แล้วเข้าใจกฎหมายมากขึ้นเยอะเลยค่ะ", image: "/test4.svg" },
    { name: "นายวิชัย เก่งมาก", title: "นักศึกษา", quote: "เนื้อหาครบถ้วน เข้าใจง่าย เรียนแล้วไม่เครียดเลย", image: "/test2.png" },
  ];

  const nextTestimonial = () => setActiveTestimonial((p) => (p + 1) % testimonials.length);
  const prevTestimonial = () => setActiveTestimonial((p) => (p - 1 + testimonials.length) % testimonials.length);

  return (
    <div className="bg-white">

      {/* ---------- HERO ---------- */}
      <section className="relative bg-[#FAFAFA] overflow-hidden">
        <Container maxWidth="xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-8 py-10 lg:py-16 relative">
            {/* Left: text */}
            <div className="z-10">
              <h1 className="font-semibold leading-tight text-[clamp(28px,6vw,61px)]">
                เรียนรู้{" "}
                <span className="inline-block border-b-8 border-red-500">ทักษะ</span>
                <br /> จากผู้สอนระดับ Top
              </h1>
              <p className="mt-6 font-medium leading-tight text-[clamp(18px,4.5vw,48px)]">
                มีคำถามใด ๆ ไหม ?
              </p>
              <div className="mt-6 flex items-center gap-3">
                <Image src="/phone-outline.svg" alt="phone-outline" width={40} height={40} />
                <a href="tel:0896587452" className="text-[clamp(16px,3.5vw,32px)] hover:underline">
                  089-658-7452
                </a>
              </div>
            </div>

            {/* Right: student image */}
            <div className="relative h-[260px] sm:h-[340px] lg:h-[520px]">
              <Image
                src="/student.svg"
                alt="student"
                width="1800"
                height="500"
                className="object-contain scale-[1.5] mt-40"
              />
            </div>
          </div>
        </Container>

        {/* Stats on mobile (<= sm): stacked below */}
       
      </section>

   



      {/* ---------- COURSES (พื้นหลังดำแบบ skew) ---------- */}
      <section className="relative bg-black">
        {/* skew background */}
        <div className="absolute inset-0 bg-black" aria-hidden />
        <Container maxWidth="xl">
          {/* unskew content */}
          <div className="relative py-12 lg:py-16">
            <div className="px-4">
              <p className="text-red-500 text-[clamp(22px,5vw,41px)] font-bold">คอร์สต่าง ๆ ของเรา</p>
              <Image src="/line1.svg" alt="line-1" width={160} height={20} className="mt-2" />
            </div>

            {/* cards */}
            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-4">
              {/* Card 1 */}
              <div className="rounded-xl bg-white shadow-lg overflow-hidden">
                <Image src="/bg-01.svg" alt="bg" width={1200} height={600} className="w-full h-auto" />
                <div className="p-5">
                  <div className="flex flex-wrap items-center gap-4 text-[#A1A1A1]">
                    <div className="flex items-center gap-2">
                      <Image src="/document.svg" alt="doc" width={24} height={24} />
                      <span>40 บทเรียน</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Image src="/clock.svg" alt="clock" width={24} height={24} />
                      <span>20ชม. 15น.</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Image src="/gap.svg" alt="cap" width={28} height={28} />
                      <span>50 คน</span>
                    </div>
                  </div>

                  <p className="text-[clamp(18px,3.5vw,28px)] mt-4">วิชากฎหมายร่วมกับ AI 101</p>

                  <div className="mt-3 flex items-center gap-2">
                    <span className="text-red-500 text-xl">4</span>
                    {Array.from({ length: 4 }).map((_, i) => (
                      <Image key={i} src="/star.svg" alt="star" width={24} height={24} />
                    ))}
                    <span className="text-sm text-gray-600">(50)</span>
                  </div>

                  <div className="mt-5 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Image src="/aun.svg" alt="instructor" width={44} height={44} className="rounded-full" />
                      <p className="text-lg">อาจารย์อั๋น</p>
                    </div>
                    <p className="text-lg font-medium">5,900 บาท</p>
                  </div>
                </div>
              </div>

              {/* Card 2 */}
              <div className="rounded-xl bg-white shadow-lg overflow-hidden">
                <Image src="/law.svg" alt="bg" width={1200} height={600} className="w-full h-auto" />
                <div className="p-5">
                  <div className="flex flex-wrap items-center gap-4 text-[#A1A1A1]">
                    <div className="flex items-center gap-2">
                      <Image src="/document.svg" alt="doc" width={24} height={24} />
                      <span>70 บทเรียน</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Image src="/clock.svg" alt="clock" width={24} height={24} />
                      <span>40ชม.</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Image src="/gap.svg" alt="cap" width={28} height={28} />
                      <span>120 คน</span>
                    </div>
                  </div>

                  <p className="text-[clamp(18px,3.5vw,28px)] mt-4">วิชากฎหมายร่วมกับ AI 2</p>

                  <div className="mt-3 flex items-center gap-2">
                    <span className="text-red-500 text-xl">4</span>
                    {Array.from({ length: 4 }).map((_, i) => (
                      <Image key={i} src="/star.svg" alt="star" width={24} height={24} />
                    ))}
                    <span className="text-sm text-gray-600">(50)</span>
                  </div>

                  {/* Instructor + price */}
                  <div className="mt-5 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Image src="/aun.svg" alt="instructor" width={44} height={44} className="rounded-full" />
                      <p className="text-lg">อาจารย์อั๋น</p>
                    </div>
                    <p className="text-lg font-medium">12,900 บาท</p>
                  </div>

                  {/* Pagination underline */}
                 
                </div>
              </div>

              {/* Card 3 (placeholder) */}
              <div className="rounded-xl bg-white shadow-lg overflow-hidden">
                <Image src="/bg-01.svg" alt="bg" width={1200} height={600} className="w-full h-auto" />
                <div className="p-5">
                  <p className="text-[clamp(18px,3.5vw,28px)]">คอร์สตัวอย่าง</p>
                  <p className="mt-2 text-gray-600">รายละเอียดคอร์สสั้น ๆ</p>
                </div>
              </div>
            </div>
          </div>
          <div className="-mt-5 flex justify-center relative bottom-5">
                    <div className="relative flex gap-8">
                      {[1, 2, 3, 4].map((num) => (
                        <button
                          key={num}
                          onClick={() => setActivePage(num)}
                          className={`relative text-3xl font-bold leading-none pb-3 transition-colors ${
                            activePage === num ? "text-red-500" : "text-white"
                          }`}
                          aria-pressed={activePage === num}
                        >
                          {num}
                        </button>
                      ))}
                      <Image
                        src="/underline.svg"
                        alt="underline"
                        width={30}
                        height={12}
                        className="absolute bottom-0 left-0 transition-transform duration-300"
                        style={{ transform: `translateX(${(activePage - 1) * 45}px)` }}
                      />
                    </div>
                  </div>
        </Container>
      </section>
      <section>
      <div className="flex flex-col sm:flex-row justify-center items-center gap-5">
  <Image
    src="friends.svg"
    alt="friends"
    className="pt-6 sm:pt-10 w-full sm:w-1/2 max-w-[400px] h-auto"
    width={400}
    height={300}
  />
  <Image
    src="group3.svg"
    alt="friends"
    className="pt-6 sm:pt-10 w-full sm:w-1/2 max-w-[400px] h-auto"
    width={400}
    height={300}
  />
</div>

<Image
  src="conf.svg"
  alt="friends"
  className="pt-6 sm:pt-10 block mx-auto w-full max-w-[400px] h-auto"
  width={400}
  height={300}
/>

        <div className="mt-10">
              <p className="text-[clamp(22px,4.5vw,38px)] font-bold text-center">ผลลัพธ์ของผู้เรียน ENCRAFT</p>
              <p className="text-[clamp(16px,3.5vw,28px)] mt-2 text-center">ผู้เรียน 90% รายงานว่ามีประโยชน์ต่อ</p>
              <p className="text-[clamp(16px,3.5vw,28px)] text-center">อาชีพ เช่น ได้ทักษะใหม่ ๆ รายได้เพิ่มขึ้น</p>
              <p className="text-[clamp(16px,3.5vw,28px)] text-center">และมีโอกาสได้งานใหม่ ๆ</p>
              <div className="mt-6">
                <button className="block mx-auto text-white bg-red-500 py-2 px-6 rounded-lg text-[clamp(16px,3.5vw,22px)]">
                  สมัครเรียน
                </button>
              </div>
            </div>
      </section>
      {/* ---------- NEWS & ARTICLES ---------- */}
      <section className="py-12">
        <Container maxWidth="lg">
          <div className="text-center">
            <p className="text-[clamp(22px,5vw,50px)] font-bold">ข่าวและบทความล่าสุด</p>
            <div className="flex justify-center mt-2">
              <Image src="/red-line.svg" width={220} height={16} alt="red-line" />
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Card 1 */}
            <article className="flex flex-col rounded-[30px] bg-white shadow-2xl overflow-hidden">
              <Image src="/team.svg" width={900} height={400} alt="team" className="w-full h-auto" />
              <div className="p-5 flex flex-col flex-1">
                <div className="py-1 px-3 bg-black text-white w-fit rounded-md">นิติศาสตร์</div>
                <p className="text-[18px] mt-4">การเปลี่ยนแปลงกฎหมายปี 2566</p>
                <div className="mt-auto flex justify-between items-center pt-6">
                  <div className="flex items-center">
                    <Image src="/aun.svg" width={44} height={44} alt="aun" className="mr-3 rounded-full" />
                    <p className="text-[18px]">อาจารย์อั๋น</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Image src="/cal.svg" width={24} height={24} alt="calendar" />
                    <p className="text-[16px]">18/06/68</p>
                  </div>
                </div>
              </div>
            </article>

            {/* Card 2 */}
            <article className="flex flex-col rounded-[30px] bg-white shadow-2xl overflow-hidden">
              <Image src="/successful.svg" width={900} height={400} alt="succ" className="w-full h-auto" />
              <div className="p-5 flex flex-col flex-1">
                <div className="py-1 px-3 bg-black text-white w-fit rounded-md">พัฒนาตนเองเพื่อนำไปสู่ความสำเร็จ</div>
                <p className="text-[18px] mt-4">Tips สำหรับพัฒนาตนเอง ปี 2568</p>
                <div className="mt-auto flex justify-between items-center pt-6">
                  <div className="flex items-center">
                    <Image src="/aun.svg" width={44} height={44} alt="aun" className="mr-3 rounded-full" />
                    <p className="text-[18px]">อาจารย์อั๋น</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Image src="/cal.svg" width={24} height={24} alt="calendar" />
                    <p className="text-[16px]">20/06/68</p>
                  </div>
                </div>
              </div>
            </article>

            {/* Card 3 */}
            <article className="flex flex-col rounded-[30px] bg-white shadow-2xl overflow-hidden">
              <Image src="/prompt.svg" width={900} height={400} alt="prompt" className="w-full h-auto" />
              <div className="p-5 flex flex-col flex-1">
                <div className="py-1 px-3 bg-black text-white w-fit rounded-md">เทคโนโลยีกับกฎหมาย</div>
                <p className="text-[18px] mt-4">การใช้ prompt เพื่อใช้กับกฎหมาย</p>
                <div className="mt-auto flex justify-between items-center pt-6">
                  <div className="flex items-center">
                    <Image src="/aun.svg" width={44} height={44} alt="aun" className="mr-3 rounded-full" />
                    <p className="text-[18px]">อาจารย์อั๋น</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Image src="/cal.svg" width={24} height={24} alt="calendar" />
                    <p className="text-[16px]">22/06/68</p>
                  </div>
                </div>
              </div>
            </article>
          </div>

          {/* CTA bar */}
          <div className="mt-12 rounded-[41px] bg-black px-6 md:px-10 py-6">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <div className="text-white text-[clamp(18px,3.5vw,31px)] text-center md:text-left">
                <p>มาร่วมงานกัน ทำให้ประสบการณ์เรียน</p>
                <p>ดียิ่งขึ้นกว่าเดิม</p>
              </div>
              <Image src="/jewery.svg" width={160} height={120} alt="jewery" className="md:ml-4 -mt-4 md:mt-0" />
              <button className="w-full md:w-auto md:ml-auto border-2 border-red-500 text-red-500 rounded-lg px-6 py-3 font-semibold hover:bg-red-500 hover:text-white transition-colors">
                สมัครเป็นผู้สอน
              </button>
            </div>
          </div>
        </Container>
      </section>

      {/* ---------- TESTIMONIALS ---------- */}
      <section className="bg-red-500 py-12">
        <Container maxWidth="xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-10">
            {/* Image */}
            <div className="flex justify-center">
              <Image
                src={testimonials[activeTestimonial].image}
                width={360}
                height={260}
                alt="testimonial"
                className="object-contain"
              />
            </div>

            {/* Text */}
            <div>
              <Image src="/quote.svg" width={90} height={90} alt="quote" className="mb-4" />
              <p className="text-white text-[clamp(18px,3.5vw,36px)] leading-snug">
                “{testimonials[activeTestimonial].quote}”
              </p>
              <p className="text-white font-bold text-[clamp(22px,4.5vw,32px)] mt-6">
                {testimonials[activeTestimonial].name}
              </p>
              <p className="text-white font-semibold text-[clamp(18px,3.5vw,28px)]">
                {testimonials[activeTestimonial].title}
              </p>

              <div className="mt-6 flex gap-4">
                <button
                  onClick={prevTestimonial}
                  className="bg-[#FFBEBE] w-[64px] h-[64px] rounded-[10px] hover:bg-[#FF9E9E] transition-colors grid place-items-center"
                  aria-label="Previous testimonial"
                >
                  <Image src="/left.svg" width={20} height={20} alt="previous" />
                </button>
                <button
                  onClick={nextTestimonial}
                  className="bg-[#FFBEBE] w-[64px] h-[64px] rounded-[10px] hover:bg-[#FF9E9E] transition-colors grid place-items-center"
                  aria-label="Next testimonial"
                >
                  <Image src="/right.svg" width={20} height={20} alt="next" />
                </button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ---------- SUBSCRIBE ---------- */}
      <section className="py-12">
        <Container maxWidth="xl">
          <p className="text-[clamp(22px,5vw,48px)] font-bold text-center">ติดตามข่าวสารจากเราได้ที่นี่</p>
          <form className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-4">
            <input
              type="email"
              name="email"
              id="email"
              placeholder="กรุณาระบุอีเมลของคุณ *"
              className="w-full sm:w-[420px] bg-[#F9F9F9] rounded-[18px] px-4 py-3 text-base"
            />
            <button
              type="submit"
              className="w-full sm:w-auto bg-[#FF8D8D] rounded-[10px] px-6 py-3 font-bold"
            >
              กดติดตามตอนนี้เลย
            </button>
          </form>
        </Container>
      </section>
    </div>
  );
}
