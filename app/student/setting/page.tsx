"use client";
import Image from "next/image";
import { Container } from "@mui/material";
import { useState } from "react";

export default function SettingPage() {
    const [formData, setFormData] = useState({
        Email: "",
        fullName: "",
        newPassword: "",
        confirmPassword: "",
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log("Form submitted:", formData);
        // Handle form submission here
    };

    return (
        <div className="min-h-screen bg-gray-50 py-8">
            <Container maxWidth="sm">
                <div className="bg-white rounded-2xl shadow-sm p-8">
                    {/* Profile Image Section */}
                    <div className="flex flex-col items-center mb-8">
                        <div className="relative">
                            <div className="w-[120px] h-[120px] rounded-full overflow-hidden border-4 border-gray-200">
                                <Image
                                    src="/woman2.svg"
                                    alt="Profile"
                                    width={120}
                                    height={120}
                                    className="object-cover"
                                />
                            </div>
                            {/* Edit Icon */}
                            <button className="absolute bottom-0 right-0 w-10 h-10 bg-red-500 rounded-full flex items-center justify-center shadow-lg hover:bg-red-600 transition-colors">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-5 w-5 text-white"
                                    viewBox="0 0 20 20"
                                    fill="currentColor"
                                >
                                    <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                                </svg>
                            </button>
                        </div>
                    </div>

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="space-y-5">
                        {/* Account Setting Field */}
                        <div className="relative">
                            <label className="block text-gray-700 text-[15px] mb-2">
                               E-mail
                            </label>
                            <div className="relative">
                                <input
                                    type="email"
                                    name="Email"
                                    value={formData.Email}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent text-[15px]"
                                    placeholder="E-mail"
                                />
                                <button
                                    type="button"
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-red-500 hover:text-red-600"
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        className="h-5 w-5"
                                        viewBox="0 0 20 20"
                                        fill="currentColor"
                                    >
                                        <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                                    </svg>
                                </button>
                            </div>
                        </div>

                        {/* Full Name Field */}
                        <div className="relative">
                            <label className="block text-gray-700 text-[15px] mb-2">
                                ชื่อ-นามสกุล
                            </label>
                            <div className="relative">
                                <input
                                    type="text"
                                    name="fullName"
                                    value={formData.fullName}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent text-[15px]"
                                    placeholder="กรอกชื่อ-นามสกุล"
                                />
                                <button
                                    type="button"
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-red-500 hover:text-red-600"
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        className="h-5 w-5"
                                        viewBox="0 0 20 20"
                                        fill="currentColor"
                                    >
                                        <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                                    </svg>
                                </button>
                            </div>
                        </div>

                        {/* New Password Field */}
                        <div>
                            <label className="block text-gray-700 text-[15px] mb-2">
                                รหัสผ่านใหม่
                            </label>
                            <input
                                type="password"
                                name="newPassword"
                                value={formData.newPassword}
                                onChange={handleChange}
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent text-[15px]"
                                placeholder="กรอกรหัสผ่านใหม่"
                            />
                        </div>

                        {/* Confirm Password Field */}
                        <div>
                            <label className="block text-gray-700 text-[15px] mb-2">
                                ยืนยันรหัสผ่านใหม่
                            </label>
                            <input
                                type="password"
                                name="confirmPassword"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent text-[15px]"
                                placeholder="ยืนยันรหัสผ่านใหม่"
                            />
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            className="w-full bg-red-500 text-white py-3 rounded-lg font-semibold text-[16px] hover:bg-red-600 transition-colors shadow-md mt-6"
                        >
                            บันทึก
                        </button>
                    </form>
                </div>
            </Container>
        </div>
    );
}
