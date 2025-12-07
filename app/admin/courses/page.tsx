"use client";
import { Container } from "@mui/material";
import { useState, useRef } from "react";
import { Upload, X } from "lucide-react";

export default function CourseManagement() {
    const [courseName, setCourseName] = useState("");
    const [price, setPrice] = useState("");
    const [description, setDescription] = useState("");
    const [duration, setDuration] = useState("");
    const [category, setCategory] = useState("");
    const [selectedTags, setSelectedTags] = useState<string[]>([]);
    const [coverImage, setCoverImage] = useState<string | null>(null);
    const [pdfFile, setPdfFile] = useState<File | null>(null);

    const coverImageRef = useRef<HTMLInputElement>(null);
    const pdfFileRef = useRef<HTMLInputElement>(null);

    const availableTags = ["คอนเซ็ป", "เทคนิค", "ภาษา"];

    const handleTagToggle = (tag: string) => {
        if (selectedTags.includes(tag)) {
            setSelectedTags(selectedTags.filter(t => t !== tag));
        } else {
            setSelectedTags([...selectedTags, tag]);
        }
    };

    const handleCoverImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setCoverImage(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handlePdfFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file && file.type === "application/pdf") {
            setPdfFile(file);
        }
    };

    const handleSubmit = () => {
        console.log({
            courseName,
            price,
            description,
            duration,
            category,
            selectedTags,
            coverImage,
            pdfFile
        });
        // Handle form submission
    };

    const handleCancel = () => {
        // Reset form or navigate back
        setCourseName("");
        setPrice("");
        setDescription("");
        setDuration("");
        setCategory("");
        setSelectedTags([]);
        setCoverImage(null);
        setPdfFile(null);
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <Container maxWidth="lg" className="py-8">
                {/* Header */}
                <h1 className="text-3xl font-bold text-gray-900 mb-8">
                    แผงควบคุม / การเรียนแบบกลุ่ม
                </h1>

                {/* Form */}
                <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-200">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Left Column */}
                        <div className="space-y-6">
                            {/* Course Name */}
                            <div>
                                <label className="block text-gray-700 font-medium mb-2">
                                    ชื่อหลักสูตร <span className="text-red-600">*</span>
                                </label>
                                <input
                                    type="text"
                                    value={courseName}
                                    onChange={(e) => setCourseName(e.target.value)}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                                    placeholder="ระบุชื่อหลักสูตร"
                                />
                            </div>

                            {/* Description */}
                            <div>
                                <label className="block text-gray-700 font-medium mb-2">
                                    รายละเอียดเกี่ยวกับหลักสูตร <span className="text-red-600">*</span>
                                </label>
                                <textarea
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    rows={4}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent resize-none"
                                    placeholder="ระบุรายละเอียด"
                                />
                            </div>

                            {/* Category */}
                            <div>
                                <label className="block text-gray-700 font-medium mb-2">
                                    หมวดหมู่ <span className="text-red-600">*</span>
                                </label>
                                <div className="flex gap-3">
                                    {availableTags.map((tag) => (
                                        <button
                                            key={tag}
                                            onClick={() => handleTagToggle(tag)}
                                            className={`px-4 py-2 rounded-lg font-medium transition-colors ${selectedTags.includes(tag)
                                                    ? "bg-gray-800 text-white"
                                                    : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                                                }`}
                                        >
                                            {tag}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Duration */}
                            <div>
                                <label className="block text-gray-700 font-medium mb-2">
                                    ชม <span className="text-red-600">*</span>
                                </label>
                                <input
                                    type="text"
                                    value={duration}
                                    onChange={(e) => setDuration(e.target.value)}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                                    placeholder="ระบุจำนวนชั่วโมง"
                                />
                            </div>

                            {/* Cover Image */}
                            <div>
                                <label className="block text-gray-700 font-medium mb-2">
                                    ภาพหน้าปก <span className="text-red-600">*</span>
                                </label>
                                <div className="space-y-3">
                                    {coverImage ? (
                                        <div className="relative w-32 h-32 rounded-lg overflow-hidden border border-gray-300">
                                            <img
                                                src={coverImage}
                                                alt="Cover preview"
                                                className="w-full h-full object-cover"
                                            />
                                            <button
                                                onClick={() => setCoverImage(null)}
                                                className="absolute top-1 right-1 bg-red-600 text-white rounded-full p-1 hover:bg-red-700"
                                            >
                                                <X size={16} />
                                            </button>
                                        </div>
                                    ) : (
                                        <div className="w-32 h-32 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center bg-gray-50">
                                            <span className="text-gray-400 text-sm">ไม่มีรูปภาพ</span>
                                        </div>
                                    )}
                                    <input
                                        ref={coverImageRef}
                                        type="file"
                                        accept="image/*"
                                        onChange={handleCoverImageChange}
                                        className="hidden"
                                    />
                                    <button
                                        onClick={() => coverImageRef.current?.click()}
                                        className="flex items-center gap-2 text-gray-700 hover:text-gray-900"
                                    >
                                        <Upload size={20} />
                                        <span className="text-sm underline">อัพโหลดรูปภาพที่นี่</span>
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Right Column */}
                        <div className="space-y-6">
                            {/* Price */}
                            <div>
                                <label className="block text-gray-700 font-medium mb-2">
                                    ราคา <span className="text-red-600">*</span>
                                </label>
                                <input
                                    type="text"
                                    value={price}
                                    onChange={(e) => setPrice(e.target.value)}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                                    placeholder="ระบุราคา"
                                />
                            </div>

                            {/* Duration (Right side) */}
                            <div>
                                <label className="block text-gray-700 font-medium mb-2">
                                    ราคา <span className="text-red-600">*</span>
                                </label>
                                <input
                                    type="text"
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                                    placeholder="ระบุข้อมูล"
                                />
                            </div>

                            {/* Tags Display */}
                            <div>
                                <label className="block text-gray-700 font-medium mb-2">
                                    หัวข้อของหลักสูตรนี้เกี่ยวกับ <span className="text-red-600">*</span>
                                </label>
                                <div className="flex gap-2">
                                    <button className="px-4 py-2 bg-gray-800 text-white rounded-lg text-sm">
                                        คอนเซ็ป
                                    </button>
                                    <button className="px-4 py-2 bg-gray-800 text-white rounded-lg text-sm">
                                        เทคนิค
                                    </button>
                                    <button className="px-4 py-2 bg-gray-800 text-white rounded-lg text-sm">
                                        ภาษา
                                    </button>
                                </div>
                            </div>

                            {/* Level */}
                            <div>
                                <label className="block text-gray-700 font-medium mb-2">
                                    ชั้น <span className="text-red-600">*</span>
                                </label>
                                <input
                                    type="text"
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                                    placeholder="ระบุชั้น"
                                />
                            </div>

                            {/* PDF File */}
                            <div>
                                <label className="block text-gray-700 font-medium mb-2">
                                    เอกสารประกอบการเรียน <span className="text-red-600">*</span>
                                </label>
                                <div className="space-y-3">
                                    {pdfFile ? (
                                        <div className="flex items-center gap-3 p-3 border border-gray-300 rounded-lg">
                                            <div className="w-16 h-16 bg-red-100 rounded flex items-center justify-center">
                                                <span className="text-red-600 font-bold text-xs">PDF</span>
                                            </div>
                                            <div className="flex-1">
                                                <p className="text-sm text-gray-700 font-medium">{pdfFile.name}</p>
                                                <p className="text-xs text-gray-500">
                                                    {(pdfFile.size / 1024).toFixed(2)} KB
                                                </p>
                                            </div>
                                            <button
                                                onClick={() => setPdfFile(null)}
                                                className="text-red-600 hover:text-red-700"
                                            >
                                                <X size={20} />
                                            </button>
                                        </div>
                                    ) : (
                                        <div className="w-32 h-32 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center bg-gray-50">
                                            <div className="text-center">
                                                <div className="w-12 h-12 bg-red-100 rounded mx-auto mb-2 flex items-center justify-center">
                                                    <span className="text-red-600 font-bold text-xs">PDF</span>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                    <input
                                        ref={pdfFileRef}
                                        type="file"
                                        accept="application/pdf"
                                        onChange={handlePdfFileChange}
                                        className="hidden"
                                    />
                                    <button
                                        onClick={() => pdfFileRef.current?.click()}
                                        className="flex items-center gap-2 text-gray-700 hover:text-gray-900"
                                    >
                                        <Upload size={20} />
                                        <span className="text-sm underline">อัพโหลดรูปภาพที่นี่</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex justify-end gap-4 mt-8">
                        <button
                            onClick={handleCancel}
                            className="px-8 py-3 border-2 border-red-600 text-red-600 rounded-lg font-semibold hover:bg-red-50 transition-colors"
                        >
                            ยกเลิก
                        </button>
                        <button
                            onClick={handleSubmit}
                            className="px-8 py-3 bg-gray-900 text-white rounded-lg font-semibold hover:bg-gray-800 transition-colors"
                        >
                            ยืนยัน
                        </button>
                    </div>
                </div>
            </Container>
        </div>
    );
}
