"use client";
import { Container } from "@mui/material";
import { useState } from "react";
import { Pencil, Trash2, ArrowUpDown } from "lucide-react";

interface Teacher {
    id: number;
    name: string;
    email: string;
    studentCount: number;
    status: string;
    approvalStatus: string;
    platform: string;
    zoomLink: string;
    registrationDate: string;
}

export default function TeachersManagement() {
    const [searchName, setSearchName] = useState("");
    const [searchEmail, setSearchEmail] = useState("");
    const [filterStatus, setFilterStatus] = useState("อนุมัติ");
    const [currentPage, setCurrentPage] = useState(1);

    // Sample data
    const teachers: Teacher[] = [
        {
            id: 1,
            name: "วิลลิสแคม",
            email: "wilai@mail.com",
            studentCount: 4,
            status: "ใช้งานอยู่",
            approvalStatus: "ยินยันแล้ว",
            platform: "เปิด",
            zoomLink: "รองบูล",
            registrationDate: "1/8/2568"
        },
        {
            id: 2,
            name: "ลีลา",
            email: "lilanee@mail.com",
            studentCount: 2,
            status: "ไม่ใช้งาน",
            approvalStatus: "ยังไม่ยืนยัน",
            platform: "เปิด",
            zoomLink: "อนุมัติ",
            registrationDate: "4/8/2568"
        },
        {
            id: 3,
            name: "สุพรรณี",
            email: "supannee@mail.com",
            studentCount: 4,
            status: "ใช้งานอยู่",
            approvalStatus: "ยินยันแล้ว",
            platform: "เปิด",
            zoomLink: "อนุมัติ",
            registrationDate: "6/8/2568"
        },
        {
            id: 4,
            name: "อาวุธ",
            email: "awut@mail.com",
            studentCount: 4,
            status: "ใช้งานอยู่",
            approvalStatus: "ยินยันแล้ว",
            platform: "เปิด",
            zoomLink: "อนุมัติ",
            registrationDate: "6/8/2568"
        }
    ];

    const totalTeachers = teachers.length;

    return (
        <div className="min-h-screen bg-gray-50">
            <Container maxWidth="xl" className="py-8">
                {/* Header */}
                <h1 className="text-3xl font-bold text-gray-900 mb-8">
                    แผงควบคุม / ผู้สอน
                </h1>

                {/* Search and Filter Section */}
                <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 mb-6">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        {/* Search by Name */}
                        <input
                            type="text"
                            placeholder="ระบุชื่อ"
                            value={searchName}
                            onChange={(e) => setSearchName(e.target.value)}
                            className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        />

                        {/* Search by Email */}
                        <input
                            type="text"
                            placeholder="ระบุอีเมล"
                            value={searchEmail}
                            onChange={(e) => setSearchEmail(e.target.value)}
                            className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        />

                        {/* Status Filter */}
                        <select
                            value={filterStatus}
                            onChange={(e) => setFilterStatus(e.target.value)}
                            className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent bg-white"
                        >
                            <option value="อนุมัติ">อนุมัติ</option>
                            <option value="รออนุมัติ">รออนุมัติ</option>
                            <option value="ปฏิเสธ">ปฏิเสธ</option>
                        </select>

                        {/* Search Button */}
                        <button className="bg-red-600 hover:bg-red-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors">
                            ตัวกรอง
                        </button>
                    </div>
                </div>

                {/* Teacher Count */}
                <p className="text-gray-600 text-lg mb-4">นักเรียน : {totalTeachers}</p>

                {/* Table with Horizontal Scroll */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[1200px]">
                            <thead className="bg-gray-50 border-b border-gray-200">
                                <tr>
                                    <th className="px-4 py-4 text-left">
                                        <div className="flex items-center gap-2 text-gray-700 font-semibold whitespace-nowrap">
                                            ชื่อ
                                            <ArrowUpDown size={16} className="text-gray-400 cursor-pointer hover:text-gray-600" />
                                        </div>
                                    </th>
                                    <th className="px-4 py-4 text-left">
                                        <div className="flex items-center gap-2 text-gray-700 font-semibold whitespace-nowrap">
                                            อีเมล
                                            <ArrowUpDown size={16} className="text-gray-400 cursor-pointer hover:text-gray-600" />
                                        </div>
                                    </th>
                                    <th className="px-4 py-4 text-left">
                                        <div className="flex items-center gap-2 text-gray-700 font-semibold whitespace-nowrap">
                                            ทะเบียนจากนักเรียน
                                            <ArrowUpDown size={16} className="text-gray-400 cursor-pointer hover:text-gray-600" />
                                        </div>
                                    </th>
                                    <th className="px-4 py-4 text-left">
                                        <div className="flex items-center gap-2 text-gray-700 font-semibold whitespace-nowrap">
                                            สถานะ
                                            <ArrowUpDown size={16} className="text-gray-400 cursor-pointer hover:text-gray-600" />
                                        </div>
                                    </th>
                                    <th className="px-4 py-4 text-left">
                                        <div className="flex items-center gap-2 text-gray-700 font-semibold whitespace-nowrap">
                                            สถานะอนุมัติ
                                            <ArrowUpDown size={16} className="text-gray-400 cursor-pointer hover:text-gray-600" />
                                        </div>
                                    </th>
                                    <th className="px-4 py-4 text-left">
                                        <div className="flex items-center gap-2 text-gray-700 font-semibold whitespace-nowrap">
                                            การเปิดห้อง zoom
                                            <ArrowUpDown size={16} className="text-gray-400 cursor-pointer hover:text-gray-600" />
                                        </div>
                                    </th>
                                    <th className="px-4 py-4 text-left">
                                        <div className="flex items-center gap-2 text-gray-700 font-semibold whitespace-nowrap">
                                            ลิงค์
                                            <ArrowUpDown size={16} className="text-gray-400 cursor-pointer hover:text-gray-600" />
                                        </div>
                                    </th>
                                    <th className="px-4 py-4 text-left">
                                        <div className="flex items-center gap-2 text-gray-700 font-semibold whitespace-nowrap">
                                            สร้างเมื่อ
                                            <ArrowUpDown size={16} className="text-gray-400 cursor-pointer hover:text-gray-600" />
                                        </div>
                                    </th>
                                    <th className="px-4 py-4 text-left text-gray-700 font-semibold whitespace-nowrap">
                                        การดำเนินการ
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {teachers.map((teacher, index) => (
                                    <tr
                                        key={teacher.id}
                                        onClick={() => window.location.href = '/admin/teacher-change'}
                                        className={`border-b border-gray-100 hover:bg-gray-50 transition-colors cursor-pointer ${index === teachers.length - 1 ? "border-b-0" : ""
                                            }`}
                                    >
                                        <td className="px-4 py-4 text-gray-900 whitespace-nowrap">{teacher.name}</td>
                                        <td className="px-4 py-4 text-gray-900 whitespace-nowrap">{teacher.email}</td>
                                        <td className="px-4 py-4 text-gray-900 whitespace-nowrap text-center">{teacher.studentCount}</td>
                                        <td className="px-4 py-4 text-gray-900 whitespace-nowrap">{teacher.status}</td>
                                        <td className="px-4 py-4 text-gray-900 whitespace-nowrap">{teacher.approvalStatus}</td>
                                        <td className="px-4 py-4 text-gray-900 whitespace-nowrap">{teacher.platform}</td>
                                        <td className="px-4 py-4 text-gray-900 whitespace-nowrap">{teacher.zoomLink}</td>
                                        <td className="px-4 py-4 text-gray-900 whitespace-nowrap">{teacher.registrationDate}</td>
                                        <td className="px-4 py-4 whitespace-nowrap">
                                            <div className="flex items-center gap-3">
                                                <button
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        // Handle edit
                                                    }}
                                                    className="text-red-600 hover:text-red-700 transition-colors"
                                                >
                                                    <Pencil size={20} />
                                                </button>
                                                <button
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        // Handle delete
                                                    }}
                                                    className="text-red-600 hover:text-red-700 transition-colors"
                                                >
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
