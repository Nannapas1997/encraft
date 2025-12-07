"use client";
import { Container } from "@mui/material";
import { useState } from "react";
import { Pencil, Trash2, ArrowUpDown } from "lucide-react";

interface Course {
    id: number;
    name: string;
    lessonCount: number;
    category: string;
    price: number;
    status: string;
    createdDate: string;
}

export default function ManageCourse() {
    const [searchName, setSearchName] = useState("");
    const [searchTitle, setSearchTitle] = useState("");
    const [filterCategory, setFilterCategory] = useState("");
    const [filterStatus, setFilterStatus] = useState("");
    const [currentPage, setCurrentPage] = useState(1);

    // Sample data
    const courses: Course[] = [
        {
            id: 1,
            name: "การสอนเป็นภาษาอย",
            lessonCount: 5,
            category: "กฎหมาย",
            price: 5200,
            status: "ใช้งานอยู่",
            createdDate: "08/07/2567"
        },
        {
            id: 2,
            name: "ภาษาจีนกลาง",
            lessonCount: 12,
            category: "ภาษา",
            price: 12500,
            status: "ใช้งานอยู่",
            createdDate: "02/04/2568"
        }
    ];

    const totalCourses = courses.length;

    return (
        <div className="min-h-screen bg-gray-50">
            <Container maxWidth="xl" className="py-8">
                {/* Header */}
                <h1 className="text-3xl font-bold text-gray-900 mb-8">
                    จัดการหลักสูตร
                </h1>

                {/* Search and Filter Section */}
                <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 mb-6">
                    <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                        {/* Search by Name */}
                        <input
                            type="text"
                            placeholder="ค้นหาผู้สอน"
                            value={searchName}
                            onChange={(e) => setSearchName(e.target.value)}
                            className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        />

                        {/* Search by Title */}
                        <input
                            type="text"
                            placeholder="ระบุชื่อ"
                            value={searchTitle}
                            onChange={(e) => setSearchTitle(e.target.value)}
                            className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        />

                        {/* Category Filter */}
                        <select
                            value={filterCategory}
                            onChange={(e) => setFilterCategory(e.target.value)}
                            className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent bg-white text-gray-500"
                        >
                            <option value="">เลือกหมวดหมู่</option>
                            <option value="กฎหมาย">กฎหมาย</option>
                            <option value="ภาษา">ภาษา</option>
                            <option value="คอนเซ็ป">คอนเซ็ป</option>
                            <option value="เทคนิค">เทคนิค</option>
                        </select>

                        {/* Status Filter */}
                        <select
                            value={filterStatus}
                            onChange={(e) => setFilterStatus(e.target.value)}
                            className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent bg-white text-gray-500"
                        >
                            <option value="">ให้ทุกคน</option>
                            <option value="ใช้งานอยู่">ใช้งานอยู่</option>
                            <option value="ไม่ใช้งาน">ไม่ใช้งาน</option>
                        </select>

                        {/* Search Button */}
                        <button className="bg-red-600 hover:bg-red-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors">
                            ตัวกรอง
                        </button>
                    </div>
                </div>

                {/* Course Count */}
                <p className="text-gray-600 text-lg mb-4">หลักสูตร : {totalCourses}</p>

                {/* Table */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-gray-50 border-b border-gray-200">
                                <tr>
                                    <th className="px-6 py-4 text-left">
                                        <div className="flex items-center gap-2 text-gray-700 font-semibold">
                                            ชื่อหลักสูตร
                                            <ArrowUpDown size={16} className="text-gray-400 cursor-pointer hover:text-gray-600" />
                                        </div>
                                    </th>
                                    <th className="px-6 py-4 text-left">
                                        <div className="flex items-center gap-2 text-gray-700 font-semibold">
                                            จำนวนบทเรียนทั้งหมด
                                            <ArrowUpDown size={16} className="text-gray-400 cursor-pointer hover:text-gray-600" />
                                        </div>
                                    </th>
                                    <th className="px-6 py-4 text-left">
                                        <div className="flex items-center gap-2 text-gray-700 font-semibold">
                                            หมวดหมู่
                                            <ArrowUpDown size={16} className="text-gray-400 cursor-pointer hover:text-gray-600" />
                                        </div>
                                    </th>
                                    <th className="px-6 py-4 text-left">
                                        <div className="flex items-center gap-2 text-gray-700 font-semibold">
                                            ราคา
                                            <ArrowUpDown size={16} className="text-gray-400 cursor-pointer hover:text-gray-600" />
                                        </div>
                                    </th>
                                    <th className="px-6 py-4 text-left">
                                        <div className="flex items-center gap-2 text-gray-700 font-semibold">
                                            สถานะ
                                            <ArrowUpDown size={16} className="text-gray-400 cursor-pointer hover:text-gray-600" />
                                        </div>
                                    </th>
                                    <th className="px-6 py-4 text-left">
                                        <div className="flex items-center gap-2 text-gray-700 font-semibold">
                                            สร้างเมื่อ
                                            <ArrowUpDown size={16} className="text-gray-400 cursor-pointer hover:text-gray-600" />
                                        </div>
                                    </th>
                                    <th className="px-6 py-4 text-left text-gray-700 font-semibold">
                                        การดำเนินการ
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {courses.map((course, index) => (
                                    <tr
                                        key={course.id}
                                        className={`border-b border-gray-100 hover:bg-gray-50 transition-colors ${index === courses.length - 1 ? "border-b-0" : ""
                                            }`}
                                    >
                                        <td className="px-6 py-4 text-gray-900">{course.name}</td>
                                        <td className="px-6 py-4 text-gray-900 text-center">{course.lessonCount}</td>
                                        <td className="px-6 py-4 text-gray-900">{course.category}</td>
                                        <td className="px-6 py-4 text-gray-900">{course.price.toLocaleString()}</td>
                                        <td className="px-6 py-4 text-gray-900">{course.status}</td>
                                        <td className="px-6 py-4 text-gray-900">{course.createdDate}</td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <button className="text-red-600 hover:text-red-700 transition-colors">
                                                    <Pencil size={20} />
                                                </button>
                                                <button className="text-red-600 hover:text-red-700 transition-colors">
                                                    <Trash2 size={20} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Pagination */}
                <div className="flex justify-end gap-2 mt-6">
                    <button
                        onClick={() => setCurrentPage(1)}
                        className={`w-12 h-12 rounded-lg font-semibold transition-colors ${currentPage === 1
                                ? "bg-red-600 text-white"
                                : "bg-red-100 text-red-400 hover:bg-red-200"
                            }`}
                    >
                        1
                    </button>
                    <button
                        onClick={() => setCurrentPage(2)}
                        className={`w-12 h-12 rounded-lg font-semibold transition-colors ${currentPage === 2
                                ? "bg-red-600 text-white"
                                : "bg-red-100 text-red-400 hover:bg-red-200"
                            }`}
                    >
                        2
                    </button>
                    <button className="w-12 h-12 rounded-lg font-semibold bg-red-100 text-red-400 hover:bg-red-200 transition-colors">
                        ›
                    </button>
                </div>
            </Container>
        </div>
    );
}
