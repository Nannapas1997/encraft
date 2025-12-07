"use client";
import Image from "next/image";
import * as React from 'react';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormControl from '@mui/material/FormControl';
import FormLabel from '@mui/material/FormLabel';
export default function teacherPage() {
    return (
        <div className="grid grid-cols-2 ">
            <Image src="/teacher.svg" alt="teacher" width="600" height="200" />
            <div className="flex flex-row items-start justify-start">
                <Image
                    src="/back.svg"
                    alt="back"
                    width={30}
                    height={30}
                    className="mt-24 ms-14"
                />

                {/* กล่องข้อความ */}
                <div className="flex flex-col ms-8 mt-20">
                    <p className="text-[35px]">สร้างหลักสูตร</p>
                    <p className="text-[35px] mt-2">คุณเคยสอนอะไรมาก่อนบ้าง ?</p>
                    <FormControl>
                        <RadioGroup
                            aria-labelledby="demo-radio-buttons-group-label"
                            defaultValue="female"
                            name="radio-buttons-group"
                            className="mt-14"
                        >
                            <div className=" h-15 border border-2 border-[#FF0000] py-1  px-10 rounded-[10px] w-[140%]">
                                <FormControlLabel value="female" control={<Radio sx={{
                                    "& .MuiSvgIcon-root": {
                                        fontSize: 30,
                                        color: "#FF0000",
                                    },
                                }} />} label="ต่อหน้าแบบไม่เป็นทางการ" slotProps={{
                                    typography: { sx: { fontSize: "25px", ml:2.5, } }, // ✅ ปรับขนาด label ได้ตรงจุด
                                }} />
                                
                            </div>
                            <div className="mt-9 h-15 border border-2 border-[#FF0000] py-1  px-10 rounded-[10px] w-[140%]">
                                <FormControlLabel value="male" control={<Radio sx={{
                                    "& .MuiSvgIcon-root": {
                                        fontSize: 30,
                                        color: "#FF0000",
                                    },
                                }} />} label="ต่อหน้าแบบมืออาชีพ" slotProps={{
                                    typography: { sx: { fontSize: "25px", ml:2.5, } }, // ✅ ปรับขนาด label ได้ตรงจุด
                                }} />
                                
                            </div>
                            <div className="mt-9 h-15 border border-2 border-[#FF0000] py-1  px-10 rounded-[10px] w-[140%]">
                                <FormControlLabel value="tran" control={<Radio sx={{
                                    "& .MuiSvgIcon-root": {
                                        fontSize: 30,
                                        color: "#FF0000",
                                    },
                                }} />} label="ออนไลน์" slotProps={{
                                    typography: { sx: { fontSize: "25px", ml:2.5, } }, // ✅ ปรับขนาด label ได้ตรงจุด
                                }} />
                                
                            </div>
                            <div className="mt-9 h-15 border border-2 border-[#FF0000] py-1  px-10 rounded-[10px] w-[140%]">
                                <FormControlLabel value="other" control={<Radio sx={{
                                    "& .MuiSvgIcon-root": {
                                        fontSize: 30,
                                        color: "#FF0000",
                                    },
                                }} />} label="อื่น ๆ" slotProps={{
                                    typography: { sx: { fontSize: "25px", ml:2.5, } }, // ✅ ปรับขนาด label ได้ตรงจุด
                                }} />
                                
                            </div>
                        </RadioGroup>
                    </FormControl>
                    <div className="w-[140%] py-4 bg-black mt-24 rounded-[20px] text-center text-white text-[35px] cursor-pointer"><a href="/teachers/teacher-description">ดำเนินการต่อ</a></div>
                </div>
            </div>

        </div>
    )
}