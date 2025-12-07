"use client";
import Image from "next/image";
import { Container } from "@mui/material";
import { useState } from "react";
import StudentHeader from "@/app/student/components/Header/page";

export default function HelpCenterPage() {
    const [activeTab, setActiveTab] = useState<"learner" | "instructor">("learner");

    const learnerCategories = [
        {
            icon: "🎯",
            title: "คู่มือเริ่มต้นใช้งาน",
            bgColor: "bg-red-500",
        },
        {
            icon: "👤",
            title: "บัญชี / โปรไฟล์",
            bgColor: "bg-black",
        },
        {
            icon: "⚠️",
            title: "การแก้ไขปัญหา",
            bgColor: "bg-black",
        },
        {
            icon: "💳",
            title: "ประสบการณ์ด้านการเรียนรู้",
            bgColor: "bg-black",
        },
        {
            icon: "🛒",
            title: "การสั่งซื้อหรือการขอคืนเงิน",
            bgColor: "bg-black",
        },
        {
            icon: "🔒",
            title: "ความเชื่อมั่นและความปลอดภัย",
            bgColor: "bg-black",
        },
    ];

    const instructorCategories = [
        {
            icon: "📚",
            title: "การสร้างคอร์ส",
            bgColor: "bg-blue-500",
        },
        {
            icon: "💰",
            title: "การจัดการรายได้",
            bgColor: "bg-black",
        },
        {
            icon: "📊",
            title: "การวิเคราะห์และรายงาน",
            bgColor: "bg-black",
        },
        {
            icon: "🎓",
            title: "การจัดการนักเรียน",
            bgColor: "bg-black",
        },
        {
            icon: "🔧",
            title: "เครื่องมือสำหรับผู้สอน",
            bgColor: "bg-black",
        },
        {
            icon: "📝",
            title: "นโยบายและแนวทาง",
            bgColor: "bg-black",
        },
    ];

    const categories = activeTab === "learner" ? learnerCategories : instructorCategories;

    return (
        <>


            {/* Hero Section */}
            <div className="relative w-full h-[600px] bg-gradient-to-br from-slate-800 to-slate-900">
                <Image
                    src="/help_center_hero_1765025964845.png"
                    alt="Help Center Hero"
                    fill
                    className="object-cover opacity-60"
                    priority
                />
                <div className="absolute inset-0 bg-black/40" />
                <Container maxWidth="xl" className="relative h-full flex items-center justify-center">
                    <h1
                        className="font-bold text-white drop-shadow-2xl leading-none"
                        style={{ fontSize: '130px', margin:"120px" }}
                    >
                        ศูนย์ช่วยเหลือ
                    </h1>
                </Container>
            </div>

            {/* Main Content */}
            <Container maxWidth="xl" className="py-12">
                {/* Tab Navigation */}
                <div className="flex justify-center items-center gap-8 mb-12">
                    <button
                        onClick={() => setActiveTab("learner")}
                        className={`text-2xl font-semibold pb-2 transition-all relative ${activeTab === "learner"
                            ? "text-gray-900"
                            : "text-gray-400 hover:text-gray-600"
                            }`}
                    >
                        Learner
                        {activeTab === "learner" && (
                            <div className="absolute bottom-0 left-0 right-0 h-1 bg-red-500 rounded-full" />
                        )}
                    </button>

                    <div className="w-px h-8 bg-gray-300" />

                    <button
                        onClick={() => setActiveTab("instructor")}
                        className={`text-2xl font-semibold pb-2 transition-all relative ${activeTab === "instructor"
                            ? "text-gray-900"
                            : "text-gray-400 hover:text-gray-600"
                            }`}
                    >
                        Instructor
                        {activeTab === "instructor" && (
                            <div className="absolute bottom-0 left-0 right-0 h-1 bg-red-500 rounded-full" />
                        )}
                    </button>
                </div>

                {/* Help Categories Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
                    {categories.map((category, index) => (
                        <div
                            key={index}
                            className="group border border-gray-200 rounded-lg p-8 hover:shadow-xl transition-all duration-300 cursor-pointer bg-white hover:scale-105"
                        >
                            <div className="flex flex-col items-center text-center gap-4">
                                {/* Icon Circle */}
                                <div
                                    className={`w-24 h-24 ${category.bgColor} rounded-full flex items-center justify-center text-4xl transition-transform group-hover:rotate-12`}
                                >

                                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center">
                                        <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center">
                                            <div className="w-6 h-6 bg-white rounded-full" />
                                        </div>
                                    </div>
                                    {category.icon === "👤" && (
                                        <div className="text-white text-5xl">
                                            <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24">
                                                <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                                            </svg>
                                        </div>
                                    )}
                                    {category.icon === "⚠️" && (
                                        <div className="text-white text-5xl">
                                            <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24">
                                                <path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z" />
                                            </svg>
                                        </div>
                                    )}
                                    {category.icon === "💳" && (
                                        <div className="text-white text-5xl">
                                            <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24">
                                                <path d="M18 4H6C3.79 4 2 5.79 2 8v8c0 2.21 1.79 4 4 4h12c2.21 0 4-1.79 4-4V8c0-2.21-1.79-4-4-4zm0 12H6V8h12v8z" />
                                                <circle cx="9" cy="13" r="1.5" />
                                            </svg>
                                        </div>
                                    )}
                                    {category.icon === "🛒" && (
                                        <div className="text-white text-5xl">
                                            <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24">
                                                <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z" />
                                            </svg>
                                        </div>
                                    )}
                                    {category.icon === "🔒" && (
                                        <div className="text-white text-5xl">
                                            <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24">
                                                <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z" />
                                            </svg>
                                        </div>
                                    )}
                                    {category.icon === "📚" && (
                                        <div className="text-white text-5xl">
                                            <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24">
                                                <path d="M21 5c-1.11-.35-2.33-.5-3.5-.5-1.95 0-4.05.4-5.5 1.5-1.45-1.1-3.55-1.5-5.5-1.5S2.45 4.9 1 6v14.65c0 .25.25.5.5.5.1 0 .15-.05.25-.05C3.1 20.45 5.05 20 6.5 20c1.95 0 4.05.4 5.5 1.5 1.35-.85 3.8-1.5 5.5-1.5 1.65 0 3.35.3 4.75 1.05.1.05.15.05.25.05.25 0 .5-.25.5-.5V6c-.6-.45-1.25-.75-2-1zm0 13.5c-1.1-.35-2.3-.5-3.5-.5-1.7 0-4.15.65-5.5 1.5V8c1.35-.85 3.8-1.5 5.5-1.5 1.2 0 2.4.15 3.5.5v11.5z" />
                                            </svg>
                                        </div>
                                    )}
                                    {category.icon === "💰" && (
                                        <div className="text-white text-5xl">
                                            <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24">
                                                <path d="M11.8 10.9c-2.27-.59-3-1.2-3-2.15 0-1.09 1.01-1.85 2.7-1.85 1.78 0 2.44.85 2.5 2.1h2.21c-.07-1.72-1.12-3.3-3.21-3.81V3h-3v2.16c-1.94.42-3.5 1.68-3.5 3.61 0 2.31 1.91 3.46 4.7 4.13 2.5.6 3 1.48 3 2.41 0 .69-.49 1.79-2.7 1.79-2.06 0-2.87-.92-2.98-2.1h-2.2c.12 2.19 1.76 3.42 3.68 3.83V21h3v-2.15c1.95-.37 3.5-1.5 3.5-3.55 0-2.84-2.43-3.81-4.7-4.4z" />
                                            </svg>
                                        </div>
                                    )}
                                    {category.icon === "📊" && (
                                        <div className="text-white text-5xl">
                                            <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24">
                                                <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z" />
                                            </svg>
                                        </div>
                                    )}
                                    {category.icon === "🎓" && (
                                        <div className="text-white text-5xl">
                                            <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24">
                                                <path d="M5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82zM12 3L1 9l11 6 9-4.91V17h2V9L12 3z" />
                                            </svg>
                                        </div>
                                    )}
                                    {category.icon === "🔧" && (
                                        <div className="text-white text-5xl">
                                            <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24">
                                                <path d="M22.7 19l-9.1-9.1c.9-2.3.4-5-1.5-6.9-2-2-5-2.4-7.4-1.3L9 6 6 9 1.6 4.7C.4 7.1.9 10.1 2.9 12.1c1.9 1.9 4.6 2.4 6.9 1.5l9.1 9.1c.4.4 1 .4 1.4 0l2.3-2.3c.5-.4.5-1.1.1-1.4z" />
                                            </svg>
                                        </div>
                                    )}
                                    {category.icon === "📝" && (
                                        <div className="text-white text-5xl">
                                            <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24">
                                                <path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z" />
                                            </svg>
                                        </div>
                                    )}
                                </div>

                                {/* Title */}
                                <h3 className="text-lg font-medium text-gray-900 group-hover:text-red-600 transition-colors">
                                    {category.title}
                                </h3>
                            </div>
                        </div>
                    ))}
                </div>
            </Container>
        </>
    );
}
