"use client";
import Image from "next/image";
import { Container } from "@mui/material";
import StudentHeader from "@/app/student/components/Header/page";

export default function MyLearningPage() {
    const myCourses = [
        {
            id: 1,
            title: "วิชาคุณครูซวงบิน AI 101",
            lessons: 40,
            videos: 20,
            students: 50,
            rating: 4,
            reviews: 50,
            instructor: {
                name: "อาจารย์ซิน",
                avatar: "/woman2.svg",
            },
            price: 5900,
        },
    ];

    return (
        <>

            {/* Hero Section */}
            <div className="relative w-full h-[200px] bg-gray-100 overflow-hidden">
                <Image
                    src="/unsplash.svg"
                    alt="My Learning Hero"
                    fill
                    className="object-cover"
                    priority
                />
                <div className="absolute inset-0 bg-white/60" />
                <Container maxWidth="xl" className="relative h-full flex items-center">
                    <div>
                        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-1">
                            การเรียนรู้ของฉัน
                        </h1>
                        <p className="text-base text-gray-600">(คอร์สที่ซื้อมาเดิมแล้ว)</p>
                    </div>
                </Container>
            </div>

            {/* Course Grid */}
            <Container maxWidth="xl" className="py-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {myCourses.map((course) => (
                        <div
                            key={course.id}
                            className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 cursor-pointer group border border-gray-100"
                        >
                            {/* Course Thumbnail */}
                            <div className="relative w-full h-[280px] overflow-hidden bg-gradient-to-br from-blue-500 to-purple-600">
                                <img
                                    src="/thumbnail.png"
                                    alt={course.title}
                                    className="w-full h-full object-cover"
                                />
                            </div>

                            {/* Course Info */}
                            <div className="p-6">
                                {/* Stats Row */}
                                <div className="flex items-center justify-between mb-5 pb-4 border-b border-gray-100">
                                    <div className="flex items-center gap-2 text-gray-600">
                                        <svg className="w-5 h-5 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M19 3h-4.18C14.4 1.84 13.3 1 12 1c-1.3 0-2.4.84-2.82 2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 0c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm2 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z" />
                                        </svg>
                                        <span className="text-sm font-medium">{course.lessons} บทเรียน</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-gray-600">
                                        <svg className="w-5 h-5 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M8 5v14l11-7z" />
                                        </svg>
                                        <span className="text-sm font-medium">{course.videos}ชม. {course.videos}นาที</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-gray-600">
                                        <svg className="w-5 h-5 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />
                                        </svg>
                                        <span className="text-sm font-medium">{course.students} คน</span>
                                    </div>
                                </div>

                                {/* Course Title */}
                                <h3 className="text-xl font-bold text-gray-900 mb-4 line-clamp-2 group-hover:text-blue-600 transition-colors min-h-[56px]">
                                    {course.title}
                                </h3>

                                {/* Rating */}
                                <div className="flex items-center gap-2 mb-5">
                                    <div className="flex items-center gap-0.5">
                                        {[...Array(5)].map((_, index) => (
                                            <svg
                                                key={index}
                                                className={`w-5 h-5 ${index < course.rating ? "text-yellow-400" : "text-gray-200"
                                                    }`}
                                                fill="currentColor"
                                                viewBox="0 0 24 24"
                                            >
                                                <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                                            </svg>
                                        ))}
                                    </div>
                                    <span className="text-sm font-medium text-gray-600">({course.reviews})</span>
                                </div>

                                {/* Instructor and Price */}
                                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                                    <div className="flex items-center gap-3">
                                        <div className="relative w-10 h-10 rounded-full overflow-hidden ring-2 ring-gray-100">
                                            <Image
                                                src={course.instructor.avatar}
                                                alt={course.instructor.name}
                                                fill
                                                className="object-cover"
                                            />
                                        </div>
                                        <span className="text-sm font-medium text-gray-700">{course.instructor.name}</span>
                                    </div>
                                    <div className="text-xl font-bold text-blue-600">
                                        {course.price.toLocaleString()} บาท
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </Container>
        </>
    );
}
