"use client";
import { Container } from "@mui/material";
import { GraduationCap, Users, BookOpen, Library } from "lucide-react";

export default function AdminDashboard() {
    const stats = [
        {
            title: "นักเรียนที่ลงทะเบียนแล้ว",
            value: "4",
            icon: GraduationCap,
            color: "text-red-600",
            link: "/admin/student-regis"
        },
        {
            title: "ผู้สอน",
            value: "4",
            icon: Users,
            color: "text-red-600",
            link: "/admin/teachers"
        },
        {
            title: "การเรียนแบบกลุ่ม",
            value: "2",
            icon: BookOpen,
            color: "text-red-600",
            link: "/admin/student_group"
        },
        {
            title: "หลักสูตร",
            value: "2",
            icon: Library,
            color: "text-red-600",
            link: "/admin/courses"
        }
    ];

    return (
        <div className="min-h-screen bg-gray-50">
            <Container maxWidth="xl" className="py-8">
                {/* Header */}
                <h1 className="text-3xl font-bold text-gray-900 mb-8">แผงควบคุม</h1>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {stats.map((stat, index) => {
                        const Icon = stat.icon;
                        return (
                            <a
                                key={index}
                                href={stat.link}
                                className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all hover:scale-[1.02] cursor-pointer block"
                            >
                                <div className="flex items-start justify-between">
                                    <div>
                                        <p className="text-gray-700 text-base mb-3">
                                            {stat.title}
                                        </p>
                                        <p className="text-4xl font-bold text-gray-900">
                                            {stat.value}
                                        </p>
                                    </div>
                                    <div className={`${stat.color}`}>
                                        <Icon size={48} strokeWidth={1.5} />
                                    </div>
                                </div>
                            </a>
                        );
                    })}
                </div>
            </Container>
        </div>
    );
}
