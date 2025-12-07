"use client";

import { Container } from "@mui/material";
import Image from "next/image";
export default function ArticlesPage() {
  return (
    <>
      <div className="relative w-full h-[500px]">
        <Image
          src="/article.svg"
          alt="hero"
          fill     // ✅ ให้รูปเต็มพื้นที่ container
          className="object-cover" // ✅ ทำให้ภาพไม่บิดและครอบเต็ม
          priority
        />

        <p className="absolute bottom-60 left-30 text-white text-[44px] font-bold">
          บทความ
        </p>
        <div className="flex flex-row gap-5"></div>
        <p className="absolute bottom-40 left-30 text-white text-[26px] font-bold">
          หน้าหลัก
        </p>
        <Image
          src="/Arrow.svg"
          width="50"
          height="80"
          alt="arrow"
          className="absolute bottom-38 left-52"
        />
        <p className="absolute bottom-40 left-65 text-white text-[26px] font-bold">
          บทความ
        </p>
      </div>
      <div className="w-full min-h-[calc(100vh-200px)] pb-20">
        <Container maxWidth="lg">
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
          <Container maxWidth="lg" disableGutters>
            <div className="w-full rounded-2xl overflow-hidden bg-white shadow-md mt-20 ">
              <div className="relative w-full h-80">
                <img
                  src="/img-article.svg"
                  alt="cover"
                  className="w-full h-full object-cover object-top"
                />
                <div className="flex justify-end">
                  <Image
                    src="/like.svg"
                    alt="search"
                    width={30}
                    height={30}
                    className="relative top-7 -translate-y-1/2 pointer-events-none"
                  />
                  <span className="text-red-500 me-5 mt-5">
                    15
                  </span>
                </div>

              </div>
              <span className="relative top-3 left-5 bg-black text-white text-sm px-3 py-1 rounded-full">
                พัฒนาตนเองเพื่อก้าวไปสู่ความสำเร็จ
              </span>
              <div className="p-4">
                <h3 className="text-xl font-bold mt-5">
                  Tips สำหรับพัฒนาตนเอง ปี 2568
                </h3>
                <div className="flex justify-between items-center gap-5 text-gray-500 text-sm flex-wrap mt-10">
                  <div className="flex items-center gap-2">
                    <img
                      src="/aun.svg"
                      alt="author"
                      className="w-6 h-6 rounded-full"
                    />
                    <span>อาจารย์อั๋น</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Image src="/calendar.svg" alt="calendar" width="20" height="20" />
                    <span>20/06/68</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Image src="/comment.svg" alt="calendar" width="20" height="20" />
                    <span>0 ความคิดเห็น</span>
                  </div>
                </div>
              </div>
            </div>
          </Container>
          <div className="w-full max-w-screen-xl mx-auto rounded-2xl overflow-hidden bg-white shadow-md">
            {/* รูปและเนื้อหาข้างใน */}
          </div>


        </Container>


      </div>
      <div className="w-full min-h[callc(100vh-200px)] pb-20">
        <Container maxWidth="lg">

          <Container maxWidth="lg" disableGutters>
            <div className="w-full rounded-2xl overflow-hidden bg-white shadow-md mt-20 ">
              <div className="relative w-full h-80">
                <img
                  src="/typing.svg"
                  alt="cover"
                  className="w-full h-full object-cover object-top"
                />
                <div className="flex justify-end">
                  <Image
                    src="/like.svg"
                    alt="search"
                    width={30}
                    height={30}
                    className="relative top-7 -translate-y-1/2 pointer-events-none"
                  />
                  <span className="text-red-500 me-5 mt-5">
                    23
                  </span>
                </div>

              </div>
              <span className="relative top-3 left-5 bg-black text-white text-sm px-3 py-1 rounded-full">
                พัฒนาตนเองเพื่อก้าวไปสู่ความสำเร็จ
              </span>
              <div className="p-4">
                <h3 className="text-xl font-bold mt-5">
                  การใช้ prompt เพื่อใช้กับกฎหมาย
                </h3>
                <div className="flex justify-between items-center gap-5 text-gray-500 text-sm flex-wrap mt-10">
                  <div className="flex items-center gap-2">
                    <img
                      src="/aun.svg"
                      alt="author"
                      className="w-6 h-6 rounded-full"
                    />
                    <span>อาจารย์อั๋น</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Image src="/calendar.svg" alt="calendar" width="20" height="20" />
                    <span>20/06/68</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Image src="/comment.svg" alt="calendar" width="20" height="20" />
                    <span>2 ความคิดเห็น</span>
                  </div>
                </div>
              </div>
            </div>
          </Container>
          <div className="w-full max-w-screen-xl mx-auto rounded-2xl overflow-hidden bg-white shadow-md">
            {/* รูปและเนื้อหาข้างใน */}
          </div>


        </Container>
      </div>
      <div className="w-full min-h[callc(100vh-200px)] pb-20">
        <Container maxWidth="lg">

          <Container maxWidth="lg" disableGutters>
            <div className="w-full rounded-2xl overflow-hidden bg-white shadow-md mt-20 ">
              <div className="relative w-full h-80">
                <img
                  src="/img-article2.svg"
                  alt="cover"
                  className="w-full h-full object-cover object-top"
                />
                <div className="flex justify-end">
                  <Image
                    src="/like.svg"
                    alt="search"
                    width={30}
                    height={30}
                    className="relative top-7 -translate-y-1/2 pointer-events-none"
                  />
                  <span className="text-red-500 me-5 mt-5">
                    78
                  </span>
                </div>

              </div>
              <span className="relative top-3 left-5 bg-black text-white text-sm px-3 py-1 rounded-full">
                นิติศาสตร์
              </span>
              <div className="p-4">
                <h3 className="text-xl font-bold mt-5">
                  การเปลี่ยนแปลงกฎหมายปี 2566
                </h3>
                <div className="flex justify-between items-center gap-5 text-gray-500 text-sm flex-wrap mt-10">
                  <div className="flex items-center gap-2">
                    <img
                      src="/aun.svg"
                      alt="author"
                      className="w-6 h-6 rounded-full"
                    />
                    <span>อาจารย์อั๋น</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Image src="/calendar.svg" alt="calendar" width="20" height="20" />
                    <span>18/06/68</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Image src="/comment.svg" alt="calendar" width="20" height="20" />
                    <span>15 ความคิดเห็น</span>
                  </div>
                </div>
              </div>
            </div>
          </Container>
          <div className="w-full max-w-screen-xl mx-auto rounded-2xl overflow-hidden bg-white shadow-md">
            {/* รูปและเนื้อหาข้างใน */}
          </div>

          <p className="text-[24px]  bg-red-500 mt-20  rounded-xl text-center text-white w-80 block mx-auto  px-5 py-2">
            การแสดงเนื้อหาเพิ่มเติม
          </p>

        </Container>
      </div>
    </>


  );
}


