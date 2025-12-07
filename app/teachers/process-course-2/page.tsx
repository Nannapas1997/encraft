"use client";
import Image from "next/image";
import * as React from "react";
import { useState } from "react";
import {
    Radio,
    RadioGroup,
    FormControlLabel,
    FormControl,
} from "@mui/material";

export default function processCourse2Page() {
    return (
        <>
        <a href="/teachers/process-course"><Image src="/back-2.svg" alt="back" width="40" height="40" className="mt-14 ml-14" /></a>
            
            <div className="flex items-center justify-center bg-black text-white text-[25px] w-15 h-15 rounded-full block mx-auto mt-20">
                2
            </div>
            <p className="text-center text-[36px] mt-10">คุณมีเวลาเพียงใดในการสร้างหลักสูตรของคุณต่อสัปดาห์</p>
            <p className="text-center text-[36px] mt-10">ไม่มีคำตอบใดผิด เราสามารถช่วยคุณให้สำเร็จตามเป้าหมายได้แม้
                คุณจะมีเวลาไม่มากนัก</p>
           <div className="flex justify-center mt-20 mb-20">
           <FormControl className="w-[900px] mx-auto">
                    <RadioGroup
                        defaultValue="option1"
                        name="radio-buttons-group"
                        className="flex flex-col items-center space-y-6"
                    >
                        {/* ตัวเลือก 1 */}
                        <div className="w-full border-2 border-[#FF0000] rounded-[10px] py-3 px-6 flex items-center">
                            <FormControlLabel
                                value="option1"
                                control={
                                    <Radio
                                        sx={{
                                            "& .MuiSvgIcon-root": { fontSize: 30, color: "#FF0000" },
                                        }}
                                    />
                                }
                                label="ฉันยุ่งมากตอนนี้ (0-2 ชั่วโมง)"
                                slotProps={{
                                    typography: { sx: { fontSize: "22px", ml: 2 } },
                                }}
                            />
                        </div>

                        {/* ตัวเลือก 2 */}
                        <div className="w-full border-2 border-[#FF0000] rounded-[10px] py-3 px-6 flex items-center">
                            <FormControlLabel
                                value="option2"
                                control={
                                    <Radio
                                        sx={{
                                            "& .MuiSvgIcon-root": { fontSize: 30, color: "#FF0000" },
                                        }}
                                    />
                                }
                                label="ฉันจะทำงานนี้ไปด้วย (2-4 ชั่วโมง)"
                                slotProps={{
                                    typography: { sx: { fontSize: "22px", ml: 2 } },
                                }}
                            />
                        </div>

                        {/* ตัวเลือก 3 */}
                        <div className="w-full border-2 border-[#FF0000] rounded-[10px] py-3 px-6 flex items-center">
                            <FormControlLabel
                                value="option3"
                                control={
                                    <Radio
                                        sx={{
                                            "& .MuiSvgIcon-root": { fontSize: 30, color: "#FF0000" },
                                        }}
                                    />
                                }
                                label="ฉันมีความยืดหยุ่นมาก (5+ ชั่วโมง)"
                                slotProps={{
                                    typography: { sx: { fontSize: "22px", ml: 2 } },
                                }}
                            />
                        </div>

                        {/* ตัวเลือก 4 */}
                        <div className="w-full border-2 border-[#FF0000] rounded-[10px] py-3 px-6 flex items-center">
                            <FormControlLabel
                                value="option4"
                                control={
                                    <Radio
                                        sx={{
                                            "& .MuiSvgIcon-root": { fontSize: 30, color: "#FF0000" },
                                        }}
                                    />
                                }
                                label="ฉันยังไม่ได้ตัดสินใจว่ามีเวลาหรือไม่"
                                slotProps={{
                                    typography: { sx: { fontSize: "22px", ml: 2 } },
                                }}
                            />
                        </div>
                    </RadioGroup>
                </FormControl>
           </div>
                {/* 🔹 กล่องกรอบสี่เหลี่ยมใหญ่ */}
                <a href="/teachers/process-course-3">
        <div className=" mb-15 md:w-[30%] py-4 bg-black mt-16 rounded-[20px] text-center text-white text-[28px] cursor-pointer hover:bg-[#333] transition block mx-auto">
          ดำเนินการต่อ
        </div>
        </a>
             </>
    )
}