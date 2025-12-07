"use client";
import { Container } from "@mui/material";
import { useState } from "react";
import { Pencil, Trash2, ArrowUpDown } from "lucide-react";

interface StudentGroup {
    id: number;
    groupName: string;
    teacher: string;
    course: string;
    studentLimit: number;
    currentStudents: number;
    maxStudents: number;
    registrationDate: string;
}

export default function StudentGroupManagement() {
    const [searchName, setSearchName] = useState("");
    const [searchEmail, setSearchEmail] = useState("");
    const [filterStatus, setFilterStatus] = useState("อนุมัติ");
    const [currentPage, setCurrentPage] = useState(1);

    // Sample data
    const groups: StudentGroup[] = [
        {
            id: 1,
            groupName: "AI เบสิคคอร์ส",
            teacher: "อ. สมา",
            course: "คอนเซ็ป",
            studentLimit: 50,
            currentStudents: 2,
            maxStudents: 50,
            registrationDate: "1/8/2568"
        },
        {
            id: 2,
            groupName: "การวิจัยเบื้องต้น",
            teacher: "อ. สมา",
            course: "ภาษา",
            studentLimit: 100,
            currentStudents: 5,
            maxStudents: 100,
            registrationDate: "4/8/2568"
        }
    ];

    const totalGroups = groups.length;

    return (
        <div className="min-h-screen bg-gray-50">
            <Container maxWidth="xl" className="py-8">
                {/* Header */}
                <h1 className="text-3xl font-bold text-gray-900 mb-8">
                    แผงควบคุม / การเรียนแบบกลุ่ม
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

                {/* Group Count */}
                <p className="text-gray-600 text-lg mb-4">หลักสูตร : {totalGroups}</p>

                {/* Table */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-gray-50 border-b border-gray-200">
                                <tr>
                                    <th className="px-6 py-4 text-left">
                                        <div className="flex items-center gap-2 text-gray-700 font-semibold">
                                            ชื่อหัวข้อ
                                            <ArrowUpDown size={16} className="text-gray-400 cursor-pointer hover:text-gray-600" />
                                        </div>
                                    </th>
                                    <th className="px-6 py-4 text-left">
                                        <div className="flex items-center gap-2 text-gray-700 font-semibold">
                                            ชื่อผู้สอน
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
                                            จำนวนที่เปิดรับนักเรียน
                                            <ArrowUpDown size={16} className="text-gray-400 cursor-pointer hover:text-gray-600" />
                                        </div>
                                    </th>
                                    <th className="px-6 py-4 text-left">
                                        <div className="flex items-center gap-2 text-gray-700 font-semibold">
                                            จำนวนนักเรียนที่ลงทะเบียน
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
                                {groups.map((group, index) => (
                                    <tr
                                        key={group.id}
                                        className={`border-b border-gray-100 hover:bg-gray-50 transition-colors ${index === groups.length - 1 ? "border-b-0" : ""
                                            }`}
                                    >
                                        <td className="px-6 py-4 text-gray-900">{group.groupName}</td>
                                        <td className="px-6 py-4 text-gray-900">{group.teacher}</td>
                                        <td className="px-6 py-4 text-gray-900">{group.course}</td>
                                        <td className="px-6 py-4 text-gray-900 text-center">{group.studentLimit}</td>
                                        <td className="px-6 py-4 text-gray-900 text-center">{group.currentStudents}</td>
                                        <td className="px-6 py-4 text-gray-900">{group.registrationDate}</td>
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
