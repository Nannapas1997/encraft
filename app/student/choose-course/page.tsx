"use client";
import "./choose-course.css";
import Image from "next/image";
import {
    Accordion,
    AccordionSummary,
    AccordionDetails,
    Rating,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import PlayCircleOutlineIcon from "@mui/icons-material/PlayCircleOutline";
import { useCart } from "@/app/context/CartContext";
import { useState } from "react";
export default function ChooseCourse() {
    const { addToCart } = useCart();
    const [added, setAdded] = useState(false);


    const handleAddCart = () => {
        addToCart();
        setAdded(true);
    };
    const sections = [
        {
            title: "บทนำ",
            lessons: [
                { name: "อ่อนน้อมถ่อมตน วิถีเอไอสไตล์ในเชิงบวก", time: "01:03" },
                { name: "อ่อนน้อมถ่อมตน วิถีเอไอสไตล์ในเชิงบวก", time: "00:38" },
                { name: "อ่อนน้อมถ่อมตน วิถีเอไอสไตล์ในเชิงบวก", time: "00:07" },
                { name: "อ่อนน้อมถ่อมตน วิถีเอไอสไตล์ในเชิงบวก", time: "03:29" },
            ],
            count: 4,
            totalTime: "5 นาที",
        },
        {
            title: "AI คืออะไร",
            count: 3,
            totalTime: "10 นาที",
            lessons: [],
        },
        {
            title: "AI คืออะไร",
            count: 3,
            totalTime: "10 นาที",
            lessons: [],
        },
        {
            title: "AI คืออะไร",
            count: 3,
            totalTime: "10 นาที",
            lessons: [],
        }
    ];
    return (
        <>
            <div className="bg-black w-full py-16">
                <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap- px-6">

                    {/* LEFT SIDE — Course Info */}
                    <div className="text-white space-y-4">

                        {/* Title */}
                        <h1 className="text-3xl font-bold">
                            วิชากฎหมายร่วมกับ AI 101
                        </h1>

                        {/* Rating Row */}
                        <div className="flex items-center gap-2 text-red-500 mt-10">
                            <span className="font-medium text-[30px]">4</span>
                            <span className="text-red-500 text-[30px]">★★★★</span>
                            <span className="text-gray-300 text-[20px]">(50)</span>
                            <span className="text-gray-300 text-[20px]">ผู้เรียน 50 คน</span>
                        </div>

                        {/* Author */}
                        <p className="text-gray-300 text-[20px] mt-10">
                            สร้างโดย อาจารย์อ้น
                        </p>

                        {/* Updated date */}
                        <div className="flex items-center gap-2 text-gray-300 text-md mt-10">
                            <span><Image src="/clock-white.svg" width={30} height={30} alt="clock-white" /></span>
                            <span>อัพเดตล่าสุด 09/2568</span>
                        </div>
                    </div>

                    {/* RIGHT SIDE — Price Box */}
                    <div className="w-full flex justify-end">
                        <div className="bg-white rounded-2xl shadow-lg overflow-hidden border max-w-[420px] w-full">

                            {/* Cover image */}
                            <div className="relative w-full h-[200px]">
                                <Image src="/course_image.svg" alt="AI" fill className="object-cover" />
                            </div>

                            {/* Content */}
                            <div className="p-6 space-y-4">

                                {/* Top price + add to cart + heart */}
                                <div className="flex items-center justify-between">
                                    <p className="text-[28px] font-bold text-gray-900">฿ 5,900</p>

                                    <button onClick={() => {
                                        addToCart();
                                        setAdded(true);
                                    }} className="px-4 py-2 bg-black text-white rounded-md hover:bg-gray-800 transition">
                                        {added ? "เพิ่มไปยังรถเข็นเรียบร้อยแล้ว" : "เพิ่มไปยังรถเข็น"}
                                    </button>

                                    <button className="border rounded-md p-2 hover:bg-gray-100 transition">
                                        <Image src="/heart.svg" width={22} height={22} alt="heart" />
                                    </button>
                                </div>

                                {/* Payment method button */}
                                <button className="w-full border border-red-400 text-red-500 py-3 rounded-lg hover:bg-red-50 transition">
                                    เลือกวิธีในการชำระเงิน
                                </button>

                            </div>
                        </div>
                    </div>

                </div>
            </div>
            <div className=" grid grid-cols-1 md:grid-cols-2 gap-70 px-6 mt-10">
                <div className="w-[500px] h-[500px] border border-2 border-[#E6E6E6] rounded-[15px]">
                    <p className="text-[30px] p-6">สิ่งที่คุณจะได้เรียนรู้</p>
                    <div className="text-[20px] p-6 flex flex-row gap-5 items-center"><span><Image src="/check2.svg" alt="check2" width={20} height={20} /></span><p>อ่อนด้อยซังเต รีไซเคิลโก๊ะเซี้ยวเช็งเม้งอ่อนด้อย</p></div>
                    <div className="text-[20px] p-6 flex flex-row gap-5 items-center"><span><Image src="/check2.svg" alt="check2" width={20} height={20} /></span><p>อ่อนด้อยซังเต รีไซเคิลโก๊ะเซี้ยวเช็งเม้งอ่อนด้อย</p></div>
                    <div className="text-[20px] p-6 flex flex-row gap-5 items-center"><span><Image src="/check2.svg" alt="check2" width={20} height={20} /></span><p>อ่อนด้อยซังเต รีไซเคิลโก๊ะเซี้ยวเช็งเม้งอ่อนด้อย</p></div>
                    <div className="text-[20px] p-6 flex flex-row gap-5 items-center"><span><Image src="/check2.svg" alt="check2" width={20} height={20} /></span><p>อ่อนด้อยซังเต รีไซเคิลโก๊ะเซี้ยวเช็งเม้งอ่อนด้อย</p></div>
                    <div className="text-[20px] p-6 flex flex-row gap-5 items-center"><span><Image src="/check2.svg" alt="check2" width={20} height={20} /></span><p>อ่อนด้อยซังเต รีไซเคิลโก๊ะเซี้ยวเช็งเม้งอ่อนด้อย</p></div>
                </div>
                <div className="w-[500px] h-[350px] border border-2 border-[#E6E6E6] rounded-[15px]">
                    <p className="text-[30px] p-6">หลักสูตรนี้ประกอบด้วย</p>
                    <div className="text-[20px] p-6 flex flex-row gap-5 items-center"><span><Image src="/video.svg" alt="video" width={30} height={30} /></span><p>20 ชั่วโมง 15 นาที</p></div>
                    <div className="text-[20px] p-6 flex flex-row gap-5 items-center"><span><Image src="/phone-2.svg" alt="phone" width={30} height={30} /></span><p>เข้าถึงผ่านมือถือ</p></div>
                    <div className="text-[20px] p-6 flex flex-row gap-5 items-center"><span><Image src="/good.svg" alt="good" width={30} height={30} /></span><p>ใบรับรองการจบหลักสูตร</p></div>
                </div>
            </div>
            <div className="border rounded-lg p-4 bg-white mt-15">
                <h3 className="font-semibold text-gray-800 mb-3 text-[15px]">
                    เนื้อหาหลักสูตร
                </h3>

                {sections.map((sec, i) => (
                    <Accordion key={i} elevation={0} className="!rounded-lg !border !mb-2">

                        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                            <div className="flex w-full justify-between items-center">
                                <span className="font-medium">{sec.title}</span>

                                <div className="flex gap-4 text-gray-500 text-sm">
                                    <span>{sec.count} การบรรยาย</span>
                                    <span>{sec.totalTime}</span>
                                </div>
                            </div>
                        </AccordionSummary>

                        {/* ถ้ามีบทเรียนในหัวข้อนี้ */}
                        {sec.lessons.length > 0 && (
                            <AccordionDetails className="bg-gray-50 rounded-lg">
                                {sec.lessons.map((lesson, idx) => (
                                    <div
                                        key={idx}
                                        className="flex justify-between items-center py-2 border-b last:border-none text-sm"
                                    >
                                        <div className="flex gap-2 items-center">
                                            <PlayCircleOutlineIcon fontSize="small" />
                                            <span>{lesson.name}</span>
                                        </div>

                                        <span className="text-gray-500">{lesson.time}</span>
                                    </div>
                                ))}
                            </AccordionDetails>
                        )}
                    </Accordion>
                ))}

                {/* ปุ่มดูเพิ่มเติม */}
                <div className="text-center mt-4">
                    <button className="w-full border rounded-md py-2 text-gray-700">
                        อีก 16 ส่วน
                    </button>
                </div>

            </div>
            <div className="mt-20"><p className="font-bold text-[30px]">วิทยากร</p></div>
            <div className="mt-5"><p className="font-semibold text-[20px]">อาจารย์อั๋น</p></div>
            <div className="flex flex-row items-center gap-3">
                <Image src="/teacher2.png" alt="teacher2" width={80} height={80} />

                <div className="flex flex-col">
                    <div className="flex flex-row items-center">
                        <Rating
                            value={4}
                            size="large"
                            readOnly
                            sx={{ color: "#FF0000" }} // สีทอง
                        />
                        <p className="font-bold">คะแนนวิทยากร 4</p>
                    </div>
                    <div className="flex flex-row items-center gap-2">
                        <Image src="/star-review.png" alt="star-review" width={30} height={30} />
                        <p className="font-bold">รีวิว 50 ราย</p>
                    </div>
                    <div className="flex flex-row items-center gap-2">
                        <Image src="/person2.svg" alt="star-review" width={30} height={30} />
                        <p className="font-bold">รีวิว 50 ราย</p>
                    </div>
                </div>
            </div>
            <p>เปราะบางวาไรตี้เลกเชอร์ พงษ์หน่อมแน้มวอเตอร์ดีเจ มินต์ เซอร์วิสเอ็นเตอร์เทนธรรมา ทรูคาแรคเตอร์วีนอุปสงค์ โพลลฃ์แฟรนไชส์ คอนโทรล
                พรีเซ็นเตอร์ฟลอร์หลวงพี่โหลนดาวน์ ทรูปักขคณนฟรังก์แบล็คกรีน เคอร์ฟิวเก๋ากี้ เทเลกราฟแฟนซีโฟล์คสเปกชะโนดออดิทอเรียมเซ็นทรัล โอ
                เปร่าเทรลเลอร์ชิฟฟอนมาราธอนเยอร์บีรา สถาปัตย์อพาร์ทเมนต์เที่ยงวันไทม์เอาท์เทปวีไอพีแฟนตาซีซิตี้บ๊อบโมเดล</p>
            <div className="flex flex-row items-center mt-10">
                <Rating
                    value={4}
                    size="large"
                    readOnly
                    sx={{ color: "#FF0000" }}
                />
                <p className="font-bold">คะแนนหลักสูตร 4 คะแนน</p>
            </div>
            <p className="text-[25px] mt-10 font-bold">ความคิดเห็นของผู้เรียน</p>
            <div className="grid grid-cols-1 md:grid-cols-3 mx-auto gap-30">
                <div className="grid-col-span-1">
                    <div className="flex flex-row gap-6">
                        <Image src="/soraya.svg" alt="soraya" width={100} height={100} />
                        <div className="flex flex-col ">
                            <p className="mt-5 font-bold">โสรยา ป้อมปราการ</p>
                            <div className="flex flex-row">
                                <Rating
                                    value={5}
                                    size="medium"
                                    readOnly
                                    sx={{ color: "#FF0000" }}
                                />
                            </div>
                            <p>อาจารย์อั๋นสอนดีมาก ๆ ค่ะ ไว้
                                คราวหน้าจะเรียนคอร์สอื่นอีก
                                นะคะ</p>
                        </div>
                    </div>
                </div>
                <div className="grid-col-span-1">
                    <div className="flex flex-row gap-6">
                        <Image src="/man2.svg" alt="soraya" width={100} height={100} />
                        <div className="flex flex-col ">
                            <p className="mt-5 font-bold">รักชาติ คงอยู่ดี</p>
                            <div className="flex flex-row">
                                <Rating
                                    value={5}
                                    size="medium"
                                    readOnly
                                    sx={{ color: "#FF0000" }}
                                />
                            </div>
                            <p>อาจารย์อั๋นสอนดีมาก ๆ ค่ะ ไว้
                                คราวหน้าจะเรียนคอร์สอื่นอีก
                                นะคะ</p>
                        </div>
                    </div>
                </div>
                <div className="grid-col-span-1">
                    <div className="flex flex-row gap-6">
                        <Image src="/soraya.svg" alt="soraya" width={100} height={100} />
                        <div className="flex flex-col ">
                            <p className="mt-5 font-bold">โสรยา ป้อมปราการ</p>
                            <div className="flex flex-row">
                                <Rating
                                    value={5}
                                    size="medium"
                                    readOnly
                                    sx={{ color: "#FF0000" }}
                                />
                            </div>
                            <p>อาจารย์อั๋นสอนดีมาก ๆ ค่ะ ไว้
                                คราวหน้าจะเรียนคอร์สอื่นอีก
                                นะคะ</p>
                        </div>
                    </div>
                </div>
            </div>
        </>

    )
}
