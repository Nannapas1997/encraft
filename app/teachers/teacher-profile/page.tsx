"use client";
import * as React from "react";
import { useEffect, useState, useRef } from "react";
import "./teacher-profile.css";
import { Container, Tabs, Tab, Box, Typography } from "@mui/material";
import { FaTrash, FaEdit, FaPlus, FaVideo } from "react-icons/fa";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormControl from '@mui/material/FormControl';
import FormLabel from '@mui/material/FormLabel';
import Link from "next/link";
import { IoArrowBackOutline } from "react-icons/io5";
export default function TeacherProfile4Page() {
    const [tabValue, setTabValue] = useState(0);
    const [inputValue, setInputValue] = useState("");
    const [tags, setTags] = useState<string[]>([]);
    const [videoUrl, setVideoUrl] = useState<string | null>(null);
    const [imageUrl, setImageUrl] = useState<string | null>(null);
    const [open, setOpen] = useState(false);
    const [title, setTitle] = useState("");
    const [sections, setSections] = useState<any[]>([]);
    const [openSectionModal, setOpenSectionModal] = useState(false);
    const [openLessonModal, setOpenLessonModal] = useState(false);
    const [currentSectionId, setCurrentSectionId] = useState<number | null>(null);
    const handleOpenLessonModal = (sectionId: number) => {
        setCurrentSectionId(sectionId);
        setOpenLessonModal(true);
    };
    const [lessonTitle, setLessonTitle] = useState("");
    const [lessonDes, setLessonDes] = useState("");
    // ✅ เพิ่มบทเรียนเข้าใน section
    const handleAddLesson = () => {
        if (!lessonTitle.trim() || currentSectionId === null) return;

        setSections((prev) =>
            prev.map((section) =>
                section.id === currentSectionId
                    ? {
                        ...section,
                        lessons: [
                            ...(Array.isArray(section.lessons) ? section.lessons : []), // ✅ ป้องกัน undefined
                            { id: Date.now(), title: lessonTitle },
                        ],
                    }
                    : section
            )
        );

        setLessonTitle("");
        setCurrentSectionId(null);
        setOpenLessonModal(false);
    };
    const handleChange = (event: React.SyntheticEvent, newValue: number) => {
        setTabValue(newValue);
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter" && inputValue.trim() !== "") {
            e.preventDefault();
            if (!tags.includes(inputValue.trim())) {
                setTags((prev) => [...prev, inputValue.trim()]);
            }
            setInputValue("");
        }
    };

    const removeTag = (indexToRemove: number) => {
        setTags((prev) => prev.filter((_, index) => index !== indexToRemove));
    };

    // 🎥 อัปโหลดวิดีโอเฉพาะ mp4
    const handleVideoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file && file.type === "video/mp4") {
            setVideoUrl(URL.createObjectURL(file));
        } else {
            alert("กรุณาเลือกไฟล์ .mp4 เท่านั้น");
        }
    };

    // 🖼 อัปโหลดรูปภาพเท่านั้น
    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file && file.type.startsWith("image/")) {
            setImageUrl(URL.createObjectURL(file));
        } else {
            alert("กรุณาเลือกไฟล์รูปภาพเท่านั้น (PNG, JPG, JPEG, WEBP)");
        }
    };
    const [requirements1, setRequirements1] = useState<string[]>([""]);
    const [requirements2, setRequirements2] = useState<string[]>([""]);
    const [requirements3, setRequirements3] = useState<string[]>([""]);
    const firstFieldRef = useRef<HTMLInputElement>(null);

    // ✅ ฟังก์ชันคำถามที่ 1
    const handleAdd1 = () => setRequirements1([...requirements1, ""]);
    const handleChange1 = (index: number, value: string) => {
        const updated = [...requirements1];
        updated[index] = value;
        setRequirements1(updated);
    };

    // ✅ ฟังก์ชันคำถามที่ 2
    const handleAdd2 = () => setRequirements2([...requirements2, ""]);
    const handleChange2 = (index: number, value: string) => {
        const updated = [...requirements2];
        updated[index] = value;
        setRequirements2(updated);
    };

    // ✅ ฟังก์ชันคำถามที่ 3
    const handleAdd3 = () => setRequirements3([...requirements3, ""]);
    const handleChange3 = (index: number, value: string) => {
        const updated = [...requirements3];
        updated[index] = value;
        setRequirements3(updated);
    };


    // ปิดด้วยปุ่ม ESC + ล็อก scroll ของ body เวลาเปิดโมดัล
    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") setOpen(false);
        };
        if (open) {
            document.body.style.overflow = "hidden";
            window.addEventListener("keydown", onKey);
            // โฟกัสช่องแรก
            setTimeout(() => firstFieldRef.current?.focus(), 0);
        } else {
            document.body.style.overflow = "";
        }
        return () => {
            window.removeEventListener("keydown", onKey);
            document.body.style.overflow = "";
        };
    }, [open]);
    const handleAddSection = () => {
        if (!title.trim()) return; // ป้องกันการบันทึกชื่อว่าง
        const newSection = {
            id: Date.now(),
            title: title.trim(),
            lessonCount: 0,
            lessons: []
        };
        setSections((prev) => [...prev, newSection]); // ✅ เพิ่ม section ใหม่
        setTitle("");
        setVideoUrl(null);
        setOpen(false); // ปิด modal
    };
    const handleDelete = (id: number) => {
        setSections((prev) => prev.filter((s) => s.id !== id));
    };

    // ปิดเมื่อคลิกพื้นหลัง (แต่ไม่ปิดเมื่อคลิกข้างในกล่อง)
    const closeOnBackdrop = (e: React.MouseEvent<HTMLDivElement>) => {
        if (e.target === e.currentTarget) setOpen(false);
    };
    const [activeTab, setActiveTab] = useState("tab1");

    return (
        <Container maxWidth="xl">
            <div className="w-full bg-white mt-8 rounded-xl shadow-lg p-6">
                {/* Tabs */}
                <Box className="flex justify-start">
                    <Tabs
                        value={tabValue}
                        onChange={handleChange}
                        TabIndicatorProps={{ style: { backgroundColor: "#FF0000", height: 3 } }}
                        sx={{
                            "& .MuiTab-root": {
                                fontWeight: 600,
                                fontSize: "1rem",
                                textTransform: "none",
                                mr: 4,
                                color: "#333",
                            },
                            "& .MuiTab-root.Mui-selected": { color: "#FF0000 !important" },
                        }}
                    >
                        <Tab label="ข้อมูลพื้นฐาน" />
                        <Tab label="จุดประสงค์ในการสร้างคอร์ส" />
                        <Tab label="รายละเอียดคอร์ส" />
                    </Tabs>
                </Box>

                {/* เนื้อหาแท็บ */}
                <Box sx={{ mt: 5 }}>
                    {tabValue === 0 && (
                        <>
                            <div className="grid grid-cols-2 gap-x-10 gap-y-6">
                                {/* ช่องที่ 1 */}
                                <div className="flex flex-col">
                                    <label htmlFor="price" className="text-[25px] mb-2">
                                        จำนวนเงินค่าคอร์ส (฿)
                                    </label>
                                    <input
                                        type="text"
                                        id="price"
                                        className="border-2 border-[#CFCFCF] w-[650px] py-4 pl-4 rounded-lg focus:outline-none"
                                    />
                                </div>

                                {/* ช่องที่ 2 */}
                                <div className="flex flex-col">
                                    <label htmlFor="category" className="text-[25px] mb-2">
                                        หมวดหมู่คอร์ส
                                    </label>
                                    <input
                                        type="text"
                                        id="category"
                                        className="border-2 border-[#CFCFCF] w-[700px] py-4 pl-4 rounded-lg focus:outline-none"
                                    />
                                </div>

                                {/* ช่องที่ 3 */}
                                <div className="flex flex-col relative">
                                    <label htmlFor="subject" className="text-[25px] mb-2">
                                        วิชา
                                    </label>
                                    <select
                                        id="subject"
                                        className="border-2 border-[#CFCFCF] w-[650px] py-4 pl-4 pr-14 rounded-lg focus:outline-none appearance-none"
                                    >
                                        <option value="math">คณิตศาสตร์</option>
                                        <option value="science">วิทยาศาสตร์</option>
                                        <option value="english">ภาษาอังกฤษ</option>
                                        <option value="thai">ภาษาไทย</option>
                                        <option value="history">ประวัติศาสตร์</option>
                                    </select>
                                    <KeyboardArrowDownIcon
                                        sx={{
                                            position: "absolute",
                                            right: "3.0rem",
                                            top: "70%",
                                            transform: "translateY(-50%)",
                                            color: "gray",
                                            fontSize: 38,
                                            pointerEvents: "none",
                                            cursor: "pointer",
                                        }}
                                    />
                                </div>

                                {/* multiple choice (tags) */}
                                <div className="flex flex-col">
                                    <label htmlFor="multiple" className="text-[25px] mb-2">
                                        หัวข้อที่เรียน (multiple choice)
                                    </label>
                                    <div className="flex flex-wrap items-center border-2 border-[#CFCFCF] rounded-lg px-3 py-2 min-h-[60px]">
                                        {tags.map((tag, index) => (
                                            <div
                                                key={index}
                                                className="flex items-center bg-[#F2F2F2] text-gray-700 rounded-full px-4 py-2 mr-2 mb-2"
                                            >
                                                <span>{tag}</span>
                                                <button
                                                    onClick={() => removeTag(index)}
                                                    className="ml-2 text-gray-500 hover:text-red-500"
                                                    type="button"
                                                >
                                                    ×
                                                </button>
                                            </div>
                                        ))}
                                        <input
                                            type="text"
                                            value={inputValue}
                                            onChange={(e) => setInputValue(e.target.value)}
                                            onKeyDown={handleKeyDown}
                                            className="flex-1 outline-none py-2 text-[18px]"
                                            placeholder="พิมพ์แล้วกด Enter"
                                        />
                                    </div>
                                </div>

                                {/* อายุ */}
                                <div className="flex flex-col relative">
                                    <label htmlFor="age" className="text-[25px] mb-2">
                                        เหมาะสำหรับอายุ
                                    </label>
                                    <select
                                        id="age"
                                        className="border-2 border-[#CFCFCF] w-[650px] py-4 pl-4 pr-14 rounded-lg focus:outline-none appearance-none"
                                    >
                                        <option value="18-20">18-20</option>
                                        <option value="21-30">21-30</option>
                                        <option value="31-40">31-40</option>
                                        <option value="41-50">41-50</option>
                                        <option value="51-60">51-60</option>
                                    </select>
                                    <KeyboardArrowDownIcon
                                        sx={{
                                            position: "absolute",
                                            right: "3.0rem",
                                            top: "70%",
                                            transform: "translateY(-50%)",
                                            color: "gray",
                                            fontSize: 38,
                                            pointerEvents: "none",
                                            cursor: "pointer",
                                        }}
                                    />
                                </div>

                                {/* ระดับชั้น */}
                                <div className="flex flex-col relative">
                                    <label htmlFor="level" className="text-[25px] mb-2">
                                        เหมาะสำหรับระดับชั้น
                                    </label>
                                    <select
                                        id="level"
                                        className="border-2 border-[#CFCFCF] w-[690px] py-4 pl-4 pr-14 rounded-lg focus:outline-none appearance-none"
                                    >
                                        <option value="ปริญญาเอก">ปริญญาเอก</option>
                                        <option value="ปริญญาโท">ปริญญาโท</option>
                                        <option value="ปริญญาตรี">ปริญญาตรี</option>
                                        <option value="คนทั่วไป">คนทั่วไป</option>
                                        <option value="ข้าราชการ">ข้าราชการ</option>
                                    </select>
                                    <KeyboardArrowDownIcon
                                        sx={{
                                            position: "absolute",
                                            right: "1.2rem",
                                            top: "70%",
                                            transform: "translateY(-50%)",
                                            color: "gray",
                                            fontSize: 38,
                                            pointerEvents: "none",
                                            cursor: "pointer",
                                        }}
                                    />
                                </div>

                                {/* วิดีโอแนะนำคอร์ส */}
                                <p className="text-[25px] col-span-2 mt-10">วิดีโอแนะนำคอร์ส</p>
                                <div className="w-full col-span-2 mt-4 rounded-xl shadow-lg p-6">
                                    {!videoUrl ? (
                                        <>
                                            <label
                                                htmlFor="file-upload-video"
                                                className="flex flex-col items-center justify-center h-56 w-full
                                   border-2 border-dashed border-[#CFCFCF] rounded-xl
                                   text-center cursor-pointer hover:bg-gray-50"
                                            >
                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    className="w-12 h-12 mb-3"
                                                    fill="none"
                                                    viewBox="0 0 24 24"
                                                    stroke="currentColor"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth="2"
                                                        d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1M8 12l4-4m0 0l4 4m-4-4v12"
                                                    />
                                                </svg>
                                                <p className="text-[18px]">
                                                    ลากไฟล์วิดีโอ .mp4 มาวางที่นี่ หรือ{" "}
                                                    <span className="text-[#FF0000] underline">เลือกไฟล์</span>
                                                </p>
                                                <p className="text-xs text-gray-500 mt-1">
                                                    รองรับเฉพาะไฟล์ .mp4 เท่านั้น ขนาดไม่เกิน 200 MB
                                                </p>
                                            </label>
                                            <input
                                                id="file-upload-video"
                                                type="file"
                                                accept="video/mp4"
                                                className="hidden"
                                                onChange={handleVideoChange}
                                            />
                                        </>
                                    ) : (
                                        <div className="flex flex-col items-center">
                                            <video
                                                src={videoUrl}
                                                controls
                                                className="w-full max-w-[700px] rounded-xl shadow-md"
                                            />
                                            <button
                                                type="button"
                                                onClick={() => setVideoUrl(null)}
                                                className="mt-4 px-6 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
                                            >
                                                เปลี่ยนวิดีโอ
                                            </button>
                                        </div>
                                    )}
                                </div>

                                {/* ภาพของคอร์ส */}
                                <p className="text-[25px] col-span-2 mt-10">ภาพของคอร์ส</p>
                                <div className="w-full col-span-2 mt-4 rounded-xl shadow-lg p-6">
                                    {!imageUrl ? (
                                        <>
                                            <label
                                                htmlFor="file-upload-image"
                                                className="flex flex-col items-center justify-center h-56 w-full
                                   border-2 border-dashed border-[#CFCFCF] rounded-xl
                                   text-center cursor-pointer hover:bg-gray-50"
                                            >
                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    className="w-12 h-12 mb-3"
                                                    fill="none"
                                                    viewBox="0 0 24 24"
                                                    stroke="currentColor"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth="2"
                                                        d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1M8 12l4-4m0 0l4 4m-4-4v12"
                                                    />
                                                </svg>
                                                <p className="text-[18px]">
                                                    ลากไฟล์รูปภาพมาวางที่นี่ หรือ{" "}
                                                    <span className="text-[#FF0000] underline">เลือกไฟล์</span>
                                                </p>
                                                <p className="text-xs text-gray-500 mt-1">
                                                    รองรับ .PNG, .JPG, .JPEG, .WEBP
                                                </p>
                                            </label>
                                            <input
                                                id="file-upload-image"
                                                type="file"
                                                accept="image/*"
                                                className="hidden"
                                                onChange={handleImageChange}
                                            />
                                        </>
                                    ) : (
                                        <div className="flex flex-col items-center">
                                            <img
                                                src={imageUrl}
                                                alt="preview"
                                                className="w-full max-w-[400px] rounded-xl shadow-md object-contain"
                                            />
                                            <button
                                                type="button"
                                                onClick={() => setImageUrl(null)}
                                                className="mt-4 px-6 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
                                            >
                                                เปลี่ยนรูปภาพ
                                            </button>
                                        </div>
                                    )}
                                </div>

                                {/* ปุ่มท้ายฟอร์ม */}
                                <div className="flex flex-row justify-end gap-6 col-span-2 mt-10">
                                    <button
                                        type="button"
                                        className="bg-white text-red-500 border border-red-500 py-3 px-[60px] rounded-[10px] font-bold text-[20px]"
                                    >
                                        ปิด
                                    </button>
                                    <button
                                        type="button"
                                        className="bg-black text-white py-3 px-[60px] rounded-[10px] font-bold text-[20px]"
                                    >
                                        บันทึก
                                    </button>
                                </div>
                            </div>
                        </>
                    )}

                    {tabValue === 1 && (
                        <>
                            {/* จุดประสงค์ในการสร้างคอร์ส */}
                            <div className="grid grid-cols-2 gap-x-10 gap-y-6">
                                {/* ช่องที่ 1 */}
                                <div className="flex flex-col">
                                    {/* 🔹 หัวข้อ 1 */}
                                    <label className="text-[25px] mb-2">เมื่อจบคอร์สของฉัน นักเรียนจะสามารถ...</label>
                                    <div className="flex flex-col gap-4">
                                        {requirements1.map((req, index) => (
                                            <input
                                                key={index}
                                                value={req}
                                                onChange={(e) => handleChange1(index, e.target.value)}
                                                className="border-2 border-[#CFCFCF] w-[800px] py-4 pl-4 rounded-lg focus:outline-none"
                                            />
                                        ))}
                                        <button
                                            onClick={handleAdd1}
                                            className="text-white bg-black px-16 py-3 rounded-xl w-fit"
                                        >
                                            เพิ่ม
                                        </button>
                                    </div>

                                    {/* คำถาม 2 */}
                                    <label className="text-[25px] mb-2 mt-10">
                                        ใครควรเรียนคอร์สนี้? ใครไม่ควรเรียน?
                                    </label>
                                    <div className="flex flex-col gap-4">
                                        {requirements2.map((req, index) => (
                                            <input
                                                key={index}
                                                value={req}
                                                onChange={(e) => handleChange2(index, e.target.value)}
                                                className="border-2 border-[#CFCFCF] w-[800px] py-4 pl-4 rounded-lg focus:outline-none"
                                            />
                                        ))}
                                        <button
                                            onClick={handleAdd2}
                                            className="text-white bg-black px-16 py-3 rounded-xl w-fit"
                                        >
                                            เพิ่ม
                                        </button>
                                    </div>

                                    {/* คำถาม 3 */}
                                    <label className="text-[25px] mb-2 mt-10">
                                        นักเรียนจำเป็นต้องรู้อะไรหรือทำอะไรบ้างก่อนเริ่มเรียนคอร์สนี้?
                                    </label>
                                    <div className="flex flex-col gap-4">
                                        {requirements3.map((req, index) => (
                                            <input
                                                key={index}
                                                value={req}
                                                onChange={(e) => handleChange3(index, e.target.value)}
                                                className="border-2 border-[#CFCFCF] w-[800px] py-4 pl-4 rounded-lg focus:outline-none"
                                            />
                                        ))}
                                        <button
                                            onClick={handleAdd3}
                                            className="text-white bg-black px-16 py-3 rounded-xl w-fit"
                                        >
                                            เพิ่ม
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </>
                    )}

                    {tabValue === 2 && (
                        <>
                        <div className="flex flex-row items-center gap-15">
                             <a href="/teachers/teacher-regis"> <IoArrowBackOutline className="text-[30px]"/> </a>
                            <button
                                onClick={() => setOpen(true)}
                                className="font-medium text-[18px] text-white bg-black py-2 px-5 rounded-lg hover:bg-gray-800 transition cursor-pointer"
                            >
                                เพิ่มหัวข้อ
                            </button>
                        </div>
                       
                            
                            {sections.length > 0 && (
                                <div className="w-full max-w-4xl space-y-4 mt-18">
                                    {sections.map((section) => (
                                        <div
                                            key={section.id}
                                            className="bg-white rounded-lg shadow border border-gray-200 p-4"
                                        >
                                            <div className="flex justify-between items-center mb-2">
                                                <h3 className="font-semibold text-gray-800 text-[18px]">
                                                    {section.title}
                                                </h3>
                                                <div className="flex items-center space-x-4">
                                                    <span className="text-gray-600">
                                                        {section.lessons.length} บทเรียน
                                                    </span>
                                                    <FaTrash
                                                        onClick={() => handleDelete(section.id)}
                                                        className="text-red-500 cursor-pointer hover:text-red-600"
                                                    />
                                                </div>
                                            </div>
                                            <hr className="border-gray-200 mb-2" />
                                            <hr className="border-gray-200 mb-3" />

                                            {/* แสดงบทเรียนที่เพิ่ม */}
                                            {section.lessons.map((lesson: { id: React.Key | null | undefined; title: string | number | bigint | boolean | React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | React.ReactPortal | Promise<string | number | bigint | boolean | React.ReactPortal | React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | null | undefined> | null | undefined; }, index: number) => (
                                                <div
                                                    key={lesson.id}
                                                    className="bg-gray-50 rounded-lg p-3 flex justify-between items-center mb-2"
                                                >
                                                    <p className="font-medium">
                                                        {index + 1}. {lesson.title}
                                                    </p>
                                                    <div className="flex items-center text-red-500 font-semibold text-[15px]">
                                                        <FaVideo className="mr-2" />
                                                        วิดีโอ
                                                    </div>
                                                </div>
                                            ))}

                                            <div onClick={() => handleOpenLessonModal(section.id)} className="text-red-500 text-sm flex items-center cursor-pointer hover:text-red-600">
                                                <FaPlus className="mr-1" /> เพิ่มบทเรียนในคอร์ส
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}

                            <div className="w-full min-h-screen flex flex-col items-center justify-center">
                                {/* ปุ่มเปิด Modal */}


                                {/* Modal */}
                                {open && (
                                    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
                                        <div className="bg-white w-[90%] max-w-[600px] rounded-2xl shadow-xl p-8 relative animate-fadeIn">
                                            {/* ปุ่มปิดมุมขวา */}
                                            <button
                                                onClick={() => setOpen(false)}
                                                className="absolute top-3 right-3 text-gray-500 hover:text-gray-800 cursor-pointer"
                                            >
                                                ✕
                                            </button>

                                            {/* หัวข้อ */}
                                            <h2 className="text-[22px] font-semibold mb-6 text-center">
                                                หัวข้อของการเรียนบทนี้
                                            </h2>

                                            {/* ฟอร์ม */}
                                            <div className="space-y-4">
                                                {/* ช่องชื่อหัวข้อ */}
                                                <div>
                                                    <label className="block text-[16px] mb-2 text-gray-700">
                                                        ชื่อหัวข้อคอร์ส :
                                                    </label>
                                                    <input
                                                        type="text"
                                                        placeholder="กรอกชื่อหัวข้อคอร์ส..."
                                                        onChange={(e) => setTitle(e.target.value)}
                                                        className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-black outline-none"
                                                    />
                                                </div>

                                                {/* ช่องคำอธิบาย */}
                                                <div>
                                                    <label className="block text-[16px] mb-2 text-gray-700">
                                                        คำอธิบายหัวข้อคอร์สนี้ :
                                                    </label>
                                                    <textarea
                                                        rows={4}
                                                        placeholder="กรอกคำอธิบายหัวข้อ..."
                                                        className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-black outline-none resize-none"
                                                    />
                                                </div>

                                                {/* ส่วนอัปโหลดไฟล์ */}
                                                <div className="w-full col-span-2 mt-4 rounded-xl shadow-lg p-6">
                                                    {!videoUrl ? (
                                                        <>
                                                            <label
                                                                htmlFor="file-upload-video"
                                                                className="flex flex-col items-center justify-center h-36 w-full
                                   border-2 border-dashed border-[#CFCFCF] rounded-xl
                                   text-center cursor-pointer hover:bg-gray-50"
                                                            >
                                                                <svg
                                                                    xmlns="http://www.w3.org/2000/svg"
                                                                    className="w-12 h-12 mb-3"
                                                                    fill="none"
                                                                    viewBox="0 0 24 24"
                                                                    stroke="currentColor"
                                                                >
                                                                    <path
                                                                        strokeLinecap="round"
                                                                        strokeLinejoin="round"
                                                                        strokeWidth="2"
                                                                        d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1M8 12l4-4m0 0l4 4m-4-4v12"
                                                                    />
                                                                </svg>
                                                                <p className="text-[18px]">
                                                                    ลากไฟล์วิดีโอ .mp4 มาวางที่นี่ หรือ{" "}
                                                                    <span className="text-[#FF0000] underline">เลือกไฟล์</span>
                                                                </p>
                                                                <p className="text-xs text-gray-500 mt-1">
                                                                    รองรับเฉพาะไฟล์ .mp4 เท่านั้น ขนาดไม่เกิน 200 MB
                                                                </p>
                                                            </label>
                                                            <input
                                                                id="file-upload-video"
                                                                type="file"
                                                                accept="video/mp4"
                                                                className="hidden"
                                                                onChange={handleVideoChange}
                                                            />
                                                        </>
                                                    ) : (
                                                        <div className="flex flex-col items-center">
                                                            <video
                                                                src={videoUrl}
                                                                controls
                                                                className="w-full max-w-[700px] rounded-xl shadow-md"
                                                            />
                                                            <button
                                                                type="button"
                                                                onClick={() => setVideoUrl(null)}
                                                                className="mt-4 px-6 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
                                                            >
                                                                เปลี่ยนวิดีโอ
                                                            </button>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>

                                            {/* ปุ่มด้านล่าง */}
                                            <div className="flex justify-end space-x-4 mt-8">
                                                <button
                                                    onClick={() => setOpen(false)}
                                                    className="px-5 py-2 rounded-lg border border-gray-400 text-gray-700 hover:bg-gray-100 cursor-pointer"
                                                >
                                                    ปิด
                                                </button>

                                                <button onClick={handleAddSection} className="px-5 py-2 rounded-lg bg-black text-white hover:bg-gray-800 cursor-pointer">
                                                    บันทึก
                                                </button>

                                            </div>
                                        </div>
                                    </div>
                                )}
                                {openLessonModal && (
                                    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
                                        <div className="bg-white w-[90%] max-w-[500px] rounded-2xl shadow-xl p-8 relative">
                                            <button
                                                onClick={() => setOpenLessonModal(false)}
                                                className="absolute top-3 right-3 text-gray-500 hover:text-gray-800 cursor-pointer"
                                            >
                                                ✕
                                            </button>
                                            <h2 className="text-[22px] font-semibold mb-6 text-left">
                                                บทเรียน
                                            </h2>
                                            <label>หัวข้อ <span className="text-red-500">*</span></label>
                                            <input
                                                type="text"
                                                value={lessonTitle}
                                                onChange={(e) => setLessonTitle(e.target.value)}
                                                className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-black outline-none"
                                            />
                                            <label>รายละเอียดคอร์ส </label>
                                            <input
                                                type="text"
                                                value={lessonDes}
                                                onChange={(e) => setLessonDes(e.target.value)}
                                                className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-black outline-none"
                                            />
                                            <p className="text-center text-[20px] mt-15">เพิ่มเนื้อหาสื่อการสอน</p>
                                            <p className="text-center text-[13px]">ความจุสูงสุดที่รับได้ 1024 mb</p>
                                            <div className="w-full col-span-2 mt-4 rounded-xl shadow-lg p-6">
                                                {!imageUrl ? (
                                                    <>
                                                        <label
                                                            htmlFor="file-upload-image"
                                                            className="flex flex-col items-center justify-center h-56 w-full
                                   border-2 border-dashed border-[#CFCFCF] rounded-xl
                                   text-center cursor-pointer hover:bg-gray-50"
                                                        >
                                                            <svg
                                                                xmlns="http://www.w3.org/2000/svg"
                                                                className="w-12 h-12 mb-3"
                                                                fill="none"
                                                                viewBox="0 0 24 24"
                                                                stroke="currentColor"
                                                            >
                                                                <path
                                                                    strokeLinecap="round"
                                                                    strokeLinejoin="round"
                                                                    strokeWidth="2"
                                                                    d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1M8 12l4-4m0 0l4 4m-4-4v12"
                                                                />
                                                            </svg>
                                                            <p className="text-[18px]">
                                                                ลากไฟล์รูปภาพมาวางที่นี่ หรือ{" "}
                                                                <span className="text-[#FF0000] underline">เลือกไฟล์</span>
                                                            </p>
                                                            <p className="text-xs text-gray-500 mt-1">

                                                            </p>
                                                        </label>
                                                        <input
                                                            id="file-upload-image"
                                                            type="file"
                                                            className="hidden"

                                                        />
                                                    </>
                                                ) : (
                                                    <div className="flex flex-col items-center">
                                                        <img
                                                            src={imageUrl}
                                                            alt="preview"
                                                            className="w-full max-w-[400px] rounded-xl shadow-md object-contain"
                                                        />
                                                        <button
                                                            type="button"
                                                            onClick={() => setImageUrl(null)}
                                                            className="mt-4 px-6 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
                                                        >
                                                            เปลี่ยนรูปภาพ
                                                        </button>
                                                    </div>
                                                )}
                                            </div>
                                            <div className="flex justify-end mt-6 space-x-3">
                                                <button
                                                    onClick={() => setOpenLessonModal(false)}
                                                    className="px-4 py-2 border border-gray-400 rounded-lg hover:bg-gray-100"
                                                >
                                                    ปิด
                                                </button>
                                                <button
                                                    onClick={handleAddLesson}
                                                    className="px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800"
                                                >
                                                    บันทึก
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                )}
                               
                            </div>
                        </>

                    )}
                </Box>
            </div>
        </Container>
    );
}
