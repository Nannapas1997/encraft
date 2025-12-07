"use client";
import Image from "next/image";
import { Container } from "@mui/material";
import { useState } from "react";

export default function SettingPage() {
    const [formData, setFormData] = useState({
        name: "",
        lastName: "",
        occupation: "",
        bio: "",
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
                        </div>
                    </div>

                    
                    <form onSubmit={handleSubmit} className="space-y-5">
                       
                        <div className="relative">
                            <label className="block text-gray-700 text-[15px] mb-2">
                               ชื่อ
                            </label>
                            <div className="relative">
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent text-[15px]"
                                    placeholder="ชื่อ"
                                />
                               
                            </div>
                        </div>

                       
                        <div className="relative">
                            <label className="block text-gray-700 text-[15px] mb-2">
                                นามสกุล
                            </label>
                            <div className="relative">
                                <input
                                    type="text"
                                    name="lastName"
                                    value={formData.lastName}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent text-[15px]"
                                    placeholder="นามสกุล"
                                />
                              
                            </div>
                        </div>

                        {/* New Password Field */}
                        <div>
                            <label className="block text-gray-700 text-[15px] mb-2">
                                อาชีพ
                            </label>
                            <input
                                type="text"
                                name="occupation"
                                value={formData.occupation}
                                onChange={handleChange}
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent text-[15px]"
                                placeholder="อาชีพ"
                            />
                        </div>

                        {/* Confirm Password Field */}
                        <div>
                            <label className="block text-gray-700 text-[15px] mb-2">
                                ชีวประวัติ
                            </label>
                            <input
                                type="text"
                                name="bio"
                                value={formData.bio}
                                onChange={handleChange}
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent text-[15px]"
                                placeholder="ชีวประวัติ"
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
