'use client';

import { Container, Button } from "@mui/material";
import { useState } from 'react';
import Image from 'next/image';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';

export default function SlipPage() {
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            setSelectedFile(file);
            const url = URL.createObjectURL(file);
            setPreviewUrl(url);
        }
    };

    return (
        <>
            <Container maxWidth="lg" className="py-16">
                <div className="flex flex-row justify-between items-center">
                    <div className="flex flex-row items-center">
                        <p className="w-10 h-10 bg-white border border-[#FF0000] rounded-full flex items-center justify-center text-red-500 text-[25px]">1</p>
                        <p className="text-red-500 flex items-center pl-8 text-[25px]">เลือกวิธีในการชำระเงิน</p>
                    </div>

                    {/* เส้นขีดตรงกลาง */}
                    <div className="flex-1 mx-8 border-t-2 border-[#FF0000]"></div>

                    <div className="flex flex-row items-center">
                        <p className="w-10 h-10 bg-white border border-[#FF0000] rounded-full flex items-center justify-center text-red-500 text-[25px]">2</p>
                        <p className="text-red-500 flex items-center pl-8 text-[25px]">เสร็จสิ้น</p>
                    </div>
                </div>
            </Container>

            <Container maxWidth="sm" className="py-16">
                {/* พื้นที่อัพโหลดสลิป */}
                <div className="mb-6">
                    <label
                        htmlFor="slip-upload"
                        className="block w-full border-2 border-dashed border-[#FF0000] rounded-[15px] p-16 text-center cursor-pointer bg-[#FFF5F5] hover:bg-[#FFE5E5] transition-colors"
                    >
                        <input
                            type="file"
                            id="slip-upload"
                            accept="image/*"
                            onChange={handleFileChange}
                            className="hidden"
                        />

                        {previewUrl ? (
                            <div className="flex flex-col items-center">
                                <Image
                                    src={previewUrl}
                                    width={200}
                                    height={300}
                                    alt="slip preview"
                                    className="rounded-lg object-contain mb-4"
                                />
                                <p className="text-[16px] text-gray-600">คลิกเพื่อเปลี่ยนรูป</p>
                            </div>
                        ) : (
                            <div className="flex flex-col items-center">
                                <CloudUploadIcon sx={{ fontSize: 60, color: '#FF0000', mb: 2 }} />
                                <p className="text-[24px] font-medium text-black mb-1">ลากแล้ววาง</p>
                                <p className="text-[24px] font-medium text-black">สลิปการโอน</p>
                            </div>
                        )}
                    </label>
                </div>

                {/* ปุ่มอัพโหลดสลิป */}
                <a href="/student/after-slip">
                    <Button
                        fullWidth
                        variant="contained"
                        sx={{
                            backgroundColor: '#FF0000',
                            borderRadius: '10px',
                            textTransform: 'none',
                            fontSize: '25px',
                            fontWeight: 'bold',
                            height: '60px',
                            '&:hover': {
                                backgroundColor: '#CC0000',
                            }
                        }}
                    >
                        อัพโหลดสลิป
                    </Button>
                </a>
            </Container>
        </>
    );
}
