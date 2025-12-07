"use client";
import { Container } from "@mui/material";
import { useState, useRef } from "react";
import { Upload, X } from "lucide-react";

export default function TeacherChange() {
    const [profileImage, setProfileImage] = useState<string>("/woman2.svg");
    const [videoFile, setVideoFile] = useState<File | null>(null);
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        address: "",
        expertise: "",
        status: "",
        zoomLink: "",
        videoIntro: ""
    });

    const profileImageRef = useRef<HTMLInputElement>(null);
    const videoFileRef = useRef<HTMLInputElement>(null);

    const handleProfileImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setProfileImage(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleVideoFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file && file.type.startsWith("video/")) {
            setVideoFile(file);
        }
    };

    const handleInputChange = (field: string, value: string) => {
        setFormData(prev => ({
            ...prev,
            [field]: value
        }));
    };

    const handleSubmit = () => {
        console.log("Form data:", formData);
        // Handle form submission
    };

    const handleCancel = () => {
        // Navigate back or reset
        window.history.back();
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <Container maxWidth="md" className="py-8">
                {/* Header */}
                <h1 className="text-2xl font-bold text-gray-900 mb-8">
                    วิดีโอแนะนำตัวของผู้สอน / ข้อมูลที่ใช้
                </h1>

                {/* Profile Image Section */}
                <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-200 mb-6">
                    <div className="flex flex-col items-center">
                        <div className="relative mb-4">
                            <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-red-600">
                                <img
                                    src={profileImage}
                                    alt="Profile"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        </div>
                        <input
                            ref={profileImageRef}
                            type="file"
                            accept="image/*"
                            onChange={handleProfileImageChange}
                            className="hidden"
                        />
                        <button
                            onClick={() => profileImageRef.current?.click()}
                            className="flex items-center gap-2 text-gray-700 hover:text-gray-900 mb-6"
                        >
                            <Upload size={20} />
                            <span className="text-sm underline">อัพโหลดรูปภาพที่นี่</span>
                        </button>

                        {/* Video Section */}
                        <div className="w-full max-w-md">
                            {videoFile ? (
                                <div className="relative bg-black rounded-lg overflow-hidden aspect-video mb-4">
                                    <video
                                        src={URL.createObjectURL(videoFile)}
                                        controls
                                        className="w-full h-full"
                                    />
                                </div>
                            ) : (
                                <div className="relative bg-black rounded-lg overflow-hidden aspect-video mb-4">
                                    <img
                                        src="/placeholder-video.jpg"
                                        alt="Video placeholder"
                                        className="w-full h-full object-cover"
                                    />
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="w-16 h-16 bg-white bg-opacity-80 rounded-full flex items-center justify-center">
                                            <div className="w-0 h-0 border-t-8 border-t-transparent border-l-12 border-l-gray-800 border-b-8 border-b-transparent ml-1"></div>
                                        </div>
                                    </div>
                                </div>
                            )}
                            <input
                                ref={videoFileRef}
                                type="file"
                                accept="video/*"
                                onChange={handleVideoFileChange}
                                className="hidden"
                            />
                            <button
                                onClick={() => videoFileRef.current?.click()}
                                className="flex items-center gap-2 text-gray-700 hover:text-gray-900 mx-auto"
                            >
                                <Upload size={20} />
                                <span className="text-sm underline">อัพโหลดวิดีโอที่นี่</span>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Form Section */}
                <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-200 mb-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* First Name */}
                        <div>
                            <label className="block text-gray-700 font-medium mb-2">
                                ชื่อ <span className="text-red-600">*</span>
                            </label>
                            <input
                                type="text"
                                value={formData.firstName}
                                onChange={(e) => handleInputChange("firstName", e.target.value)}
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                                placeholder="ระบุชื่อ"
                            />
                        </div>

                        {/* Last Name */}
                        <div>
                            <label className="block text-gray-700 font-medium mb-2">
                                นามสกุล <span className="text-red-600">*</span>
                            </label>
                            <input
                                type="text"
                                value={formData.lastName}
                                onChange={(e) => handleInputChange("lastName", e.target.value)}
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                                placeholder="ระบุนามสกุล"
                            />
                        </div>

                        {/* Email */}
                        <div>
                            <label className="block text-gray-700 font-medium mb-2">
                                อีเมล <span className="text-red-600">*</span>
                            </label>
                            <input
                                type="email"
                                value={formData.email}
                                onChange={(e) => handleInputChange("email", e.target.value)}
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                                placeholder="ระบุอีเมล"
                            />
                        </div>

                        {/* Phone */}
                        <div>
                            <label className="block text-gray-700 font-medium mb-2">
                                เบอร์โทร <span className="text-red-600">*</span>
                            </label>
                            <input
                                type="tel"
                                value={formData.phone}
                                onChange={(e) => handleInputChange("phone", e.target.value)}
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                                placeholder="ระบุเบอร์โทร"
                            />
                        </div>

                        {/* Address */}
                        <div>
                            <label className="block text-gray-700 font-medium mb-2">
                                ที่อยู่ <span className="text-red-600">*</span>
                            </label>
                            <input
                                type="text"
                                value={formData.address}
                                onChange={(e) => handleInputChange("address", e.target.value)}
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                                placeholder="ระบุที่อยู่"
                            />
                        </div>

                        {/* Expertise */}
                        <div>
                            <label className="block text-gray-700 font-medium mb-2">
                                ความเชี่ยวชาญ <span className="text-red-600">*</span>
                            </label>
                            <input
                                type="text"
                                value={formData.expertise}
                                onChange={(e) => handleInputChange("expertise", e.target.value)}
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                                placeholder="ระบุความเชี่ยวชาญ"
                            />
                        </div>

                        {/* Status */}
                        <div>
                            <label className="block text-gray-700 font-medium mb-2">
                                สถานะ <span className="text-red-600">*</span>
                            </label>
                            <input
                                type="text"
                                value={formData.status}
                                onChange={(e) => handleInputChange("status", e.target.value)}
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                                placeholder="ระบุสถานะ"
                            />
                        </div>

                        {/* Zoom Link */}
                        <div>
                            <label className="block text-gray-700 font-medium mb-2">
                                ลิงค์ <span className="text-red-600">*</span>
                            </label>
                            <input
                                type="text"
                                value={formData.zoomLink}
                                onChange={(e) => handleInputChange("zoomLink", e.target.value)}
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                                placeholder="ระบุลิงค์"
                            />
                        </div>
                    </div>

                    {/* Video Intro URL */}
                    <div className="mt-6">
                        <label className="block text-gray-700 font-medium mb-2">
                            วิดีโอแนะนำตัว
                        </label>
                        <input
                            type="text"
                            value={formData.videoIntro}
                            onChange={(e) => handleInputChange("videoIntro", e.target.value)}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                            placeholder="ระบุ URL วิดีโอ"
                        />
                    </div>

                    {/* Additional Fields */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                        <div>
                            <label className="block text-gray-700 font-medium mb-2">
                                ประสบการณ์การสอน
                            </label>
                            <input
                                type="text"
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                                placeholder="ระบุประสบการณ์"
                            />
                        </div>

                        <div>
                            <label className="block text-gray-700 font-medium mb-2">
                                คำอธิบาย
                            </label>
                            <input
                                type="text"
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                                placeholder="ระบุคำอธิบาย"
                            />
                        </div>
                    </div>

                    {/* File Uploads */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                        <div>
                            <label className="block text-gray-700 font-medium mb-2">
                                ประวัติการศึกษา (pdf)
                            </label>
                            <input
                                type="text"
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                                placeholder="อัพโหลดไฟล์"
                            />
                        </div>

                        <div>
                            <label className="block text-gray-700 font-medium mb-2">
                                ประกาศนียบัตร
                            </label>
                            <input
                                type="text"
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                                placeholder="อัพโหลดไฟล์"
                            />
                        </div>
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="flex justify-end gap-4">
                    <button
                        onClick={handleCancel}
                        className="px-8 py-3 border-2 border-red-600 text-red-600 rounded-lg font-semibold hover:bg-red-50 transition-colors"
                    >
                        ยกเลิก
                    </button>
                    <a href="/admin/manage-course">
                        <button
                            onClick={handleSubmit}
                            className="px-8 py-3 bg-gray-900 text-white rounded-lg font-semibold hover:bg-gray-800 transition-colors"
                        >
                            ยืนยัน
                        </button> 
                    </a>
                </div>
            </Container>
        </div>
    );
}
