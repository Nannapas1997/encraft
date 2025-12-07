"use client";
import { useState } from "react";
import { FaFilePdf, FaFileWord, FaTrash } from "react-icons/fa";
import { IoArrowBackOutline } from "react-icons/io5";
export default function StudyGroupPage() {
    const [imageUrl, setImageUrl] = useState<string | null>(null);
    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file && file.type.startsWith("image/")) {
            setImageUrl(URL.createObjectURL(file));
        } else {
            alert("กรุณาเลือกไฟล์รูปภาพเท่านั้น (PNG, JPG, JPEG, WEBP)");
        }
    };
    const [files, setFiles] = useState<File[]>([]);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFiles = Array.from(e.target.files || []);

        // ✅ กรองเฉพาะ pdf / word เท่านั้น
        const validFiles = selectedFiles.filter((file) =>
            ["application/pdf",
                "application/msword",
                "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
            ].includes(file.type)
        );

        // ถ้าไม่ใช่ไฟล์ที่อนุญาตให้แสดงแจ้งเตือน
        if (validFiles.length !== selectedFiles.length) {
            alert("อนุญาตเฉพาะไฟล์ PDF หรือ Word เท่านั้น!");
        }

        setFiles((prev) => [...prev, ...validFiles]);
    };

    const handleRemove = (index: number) => {
        setFiles((prev) => prev.filter((_, i) => i !== index));
    };
    return (
        <>
            <a href="/teachers/teacher-regis"><IoArrowBackOutline className="ml-15 mt-10 text-[40px]" /></a>

            <h2 className="text-[30px] ml-15 mt-15 mb-20">สร้างห้องเรียนกลุ่มใหม่สำหรับนักเรียน</h2>
            <label className="text-[20px] mx-24 ">ชื่อกลุ่ม <span className="text-red-500">*</span></label><br />
            <input type="text" className="mx-24 w-[900px] border border-gray-300 rounded-lg p-3 outline-none" /><br /><br />
            <label className="text-[20px] mx-24 ">ชั้นเรียน <span className="text-red-500">*</span></label><br />
            <input type="text" className="mx-24 w-[900px] border border-gray-300 rounded-lg p-3 outline-none" /><br /><br />
            <label className="text-[20px] mx-24 ">หมวดหมู่คอร์ส <span className="text-red-500">*</span></label><br />
            <input type="text" className="mx-24 w-[900px] border border-gray-300 rounded-lg p-3 outline-none" /><br /><br />
            <label className="text-[20px] mx-24 ">วิชา<span className="text-red-500">*</span></label><br />
            <input type="text" className="mx-24 w-[900px] border border-gray-300 rounded-lg p-3 outline-none" /><br /><br />
            <label className="text-[20px] mx-24 ">จำนวนคนสูงสุดที่สามารถจองได้<span className="text-red-500">*</span></label><br />
            <input type="text" className="mx-24 w-[900px] border border-gray-300 rounded-lg p-3 outline-none" /><br /><br />
            <label className="text-[20px] mx-24 ">ราคา (฿)</label><br />
            <input type="text" className="mx-24 w-[900px] border border-gray-300 rounded-lg p-3 outline-none" /><br /><br />
            <label className="text-[20px] mx-24 ">ภาพหลักของคอร์ส<span className="text-red-500">*</span></label><br />
            <div className="w-full col-span-2 mt-4 rounded-xl shadow-lg p-6">
                {!imageUrl ? (
                    <>
                        <label
                            htmlFor="file-upload-image"
                            className="flex flex-col items-center justify-center h-56 w-full
                                   border-2 border-dashed border-[#CFCFCF] rounded-xl
                                   text-center cursor-pointer hover:bg-gray-50"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="w-12 h-12 mb-3"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1M8 12l4-4m0 0l4 4m-4-4v12"
                                />
                            </svg>
                            <p className="text-[18px]">
                                ลากไฟล์รูปภาพมาวางที่นี่ หรือ{" "}
                                <span className="text-[#FF0000] underline">เลือกไฟล์</span>
                            </p>
                            <p className="text-xs text-gray-500 mt-1">
                                รองรับ .PNG, .JPG, .JPEG, .WEBP
                            </p>
                        </label>
                        <input
                            id="file-upload-image"
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={handleImageChange}
                        />
                    </>
                ) : (
                    <div className="flex flex-col items-center">
                        <img
                            src={imageUrl}
                            alt="preview"
                            className="w-full max-w-[400px] rounded-xl shadow-md object-contain"
                        />
                        <button
                            type="button"
                            onClick={() => setImageUrl(null)}
                            className="mt-4 px-6 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
                        >
                            เปลี่ยนรูปภาพ
                        </button>
                    </div>
                )}
                 <div className="w-full  mx-auto bg-white rounded-2xl shadow-md p-8 mt-15">
      <h2 className="text-[22px] font-semibold mb-4">อัปโหลดไฟล์เอกสาร</h2>

      {/* Input Upload */}
      <label className="border-2 border-dashed border-gray-300 rounded-lg p-6 flex flex-col items-center justify-center text-center text-gray-600 hover:border-red-500 transition cursor-pointer">
        <p className="text-[18px] mb-2">ลากหรือเลือกไฟล์ PDF / Word ที่นี่</p>
        <input
          type="file"
          accept=".pdf,.doc,.docx"
          onChange={handleFileChange}
          multiple
          className="hidden"
        />
      </label>

      {/* รายการไฟล์ */}
      {files.length > 0 && (
        <div className="mt-20 space-y-4">
          {files.map((file, index) => {
            const isPDF = file.type === "application/pdf";
            const isWord =
              file.type === "application/msword" ||
              file.type ===
                "application/vnd.openxmlformats-officedocument.wordprocessingml.document";

            return (
              <div
                key={index}
                className="flex items-center justify-between bg-gray-50 border border-gray-200 rounded-lg p-3 hover:shadow-sm transition"
              >
                <div className="flex items-center space-x-3">
                  {isPDF && <FaFilePdf className="text-red-600 text-3xl" />}
                  {isWord && <FaFileWord className="text-blue-600 text-3xl" />}
                  <span className="text-gray-800 font-medium">{file.name}</span>
                </div>

                <button
                  onClick={() => handleRemove(index)}
                  className="text-red-500 hover:text-red-700 transition"
                >
                  <FaTrash />
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
          </div>
        </>
    );

}