'use client';

import { useState } from 'react';
import { Container, Button, IconButton } from "@mui/material";
import Image from 'next/image';
import PlayCircleOutlineIcon from '@mui/icons-material/PlayCircleOutline';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import PersonIcon from '@mui/icons-material/Person';
import ThumbUpIcon from '@mui/icons-material/ThumbUp';
import ChatBubbleOutlineIcon from '@mui/icons-material/ChatBubbleOutline';
import DownloadIcon from '@mui/icons-material/Download';
import BookmarkBorderIcon from '@mui/icons-material/BookmarkBorder';
import SettingsIcon from '@mui/icons-material/Settings';
import Link from 'next/link';

export default function Course2() {
    const [questionText, setQuestionText] = useState('');
    const maxChars = 1500;

    return (
        <div className="bg-white min-h-screen">
            {/* Top Section - Course Title */}
            <div className="bg-white border-b border-gray-200">
                <Container maxWidth="xl" className="py-4">
                    <h1 className="text-[18px] font-bold">บทที่ 1 : แนะนำ</h1>
                </Container>
            </div>

            <Container maxWidth="xl" className="py-6">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    {/* Left Sidebar - Lesson List */}
                    <div className="lg:col-span-3">
                        <div className="bg-white border border-gray-200 rounded-lg sticky top-4">
                            <div className="p-3 border-b border-gray-200">
                                <div className="flex items-center justify-between mb-2">
                                    <span className="text-[14px] font-medium">1 of 10</span>
                                    <SettingsIcon sx={{ fontSize: 20, color: '#666' }} />
                                </div>
                            </div>

                            <div className="max-h-[calc(100vh-200px)] overflow-y-auto">
                                {/* Lesson Items */}
                                {[
                                    { title: 'บทเรียนที่ 1 บทนำเกี่ยวกับ AI และกฎหมาย', completed: true, active: false },
                                    { title: 'บทเรียนที่ 2 ประวัติความเป็นมาของ AI', completed: true, active: false },
                                    { title: 'บทเรียนที่ 3 AI กับกฎหมาย', completed: true, active: true },
                                    { title: 'บทเรียนที่ 4 กรณีศึกษา', completed: false, active: false },
                                ].map((lesson, index) => (
                                    <div
                                        key={index}
                                        className={`flex items-start gap-3 p-3 border-b border-gray-100 cursor-pointer hover:bg-gray-50 ${lesson.active ? 'bg-red-50' : ''
                                            }`}
                                    >
                                        <div className="flex-shrink-0 mt-1">
                                            {lesson.completed ? (
                                                <CheckCircleIcon sx={{ fontSize: 18, color: '#FF0000' }} />
                                            ) : (
                                                <div className="w-[18px] h-[18px] border-2 border-gray-300 rounded-full"></div>
                                            )}
                                        </div>
                                        <p className={`text-[13px] leading-relaxed ${lesson.active ? 'font-medium' : ''}`}>
                                            {lesson.title}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Center Column - Video & Content */}
                    <div className="lg:col-span-9 space-y-6">
                        {/* Video Player */}
                        <div className="bg-black rounded-lg overflow-hidden" style={{ aspectRatio: '16/9' }}>
                            <div className="relative w-full h-full">
                                <Image
                                    src="/course-ai.jpg"
                                    fill
                                    alt="video"
                                    className="object-cover"
                                />
                                {/* Play Button Overlay */}
                                <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-30">
                                    <button className="w-20 h-20 bg-white bg-opacity-90 rounded-full flex items-center justify-center hover:bg-opacity-100 transition-all">
                                        <PlayCircleOutlineIcon sx={{ fontSize: 50, color: '#FF0000' }} />
                                    </button>
                                </div>

                                {/* Video Controls */}
                                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-4">
                                    <div className="flex items-center justify-between text-white">
                                        <div className="flex items-center gap-3">
                                            <IconButton size="small" sx={{ color: 'white' }}>
                                                <PlayCircleOutlineIcon />
                                            </IconButton>
                                            <span className="text-sm">0:00</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="text-sm">0:00</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex items-center justify-center gap-3">
                            <Button
                                variant="outlined"
                                startIcon={<DownloadIcon />}
                                sx={{
                                    borderColor: '#000',
                                    color: '#000',
                                    borderRadius: '20px',
                                    textTransform: 'none',
                                    fontSize: '14px',
                                    px: 3,
                                    height: '36px'
                                }}
                            >
                                ดาวน์โหลด
                            </Button>
                            <Button
                                variant="outlined"
                                startIcon={<BookmarkBorderIcon />}
                                sx={{
                                    borderColor: '#000',
                                    color: '#000',
                                    borderRadius: '20px',
                                    textTransform: 'none',
                                    fontSize: '14px',
                                    px: 3,
                                    height: '36px'
                                }}
                            >
                                บันทึก
                            </Button>
                            <Button
                                variant="contained"
                                sx={{
                                    backgroundColor: '#FF0000',
                                    borderRadius: '20px',
                                    textTransform: 'none',
                                    fontSize: '14px',
                                    px: 4,
                                    height: '36px',
                                    '&:hover': {
                                        backgroundColor: '#CC0000',
                                    }
                                }}
                            >
                                ถัดไป
                            </Button>
                        </div>

                        {/* Question Input Box */}
                        <div className="border border-gray-300 rounded-lg p-4">
                            <div className="flex items-center gap-2 mb-3">
                                <SettingsIcon sx={{ fontSize: 24, color: '#666' }} />
                                <input
                                    type="text"
                                    placeholder="มีคำถามหรือข้อสงสัย?"
                                    className="flex-1 text-[15px] outline-none"
                                    value={questionText}
                                    onChange={(e) => setQuestionText(e.target.value)}
                                    maxLength={maxChars}
                                />
                            </div>
                            <div className="text-right text-[12px] text-gray-400">
                                {questionText.length}/{maxChars}
                            </div>
                        </div>

                        {/* Discussion Section */}
                        <div className="space-y-4">
                            <h3 className="text-[18px] font-bold">การสนทนา</h3>

                            {/* Discussion Items */}
                            {[
                                {
                                    title: 'ข้อสงสัยเกี่ยวกับ AI และการใช้งานในวงการกฎหมาย',
                                    likes: 45,
                                    comments: 10
                                },
                                {
                                    title: 'ข้อสงสัยเกี่ยวกับ AI และการใช้งานในวงการกฎหมาย',
                                    likes: 45,
                                    comments: 10
                                }
                            ].map((item, index) => (
                                <div key={index} className="border-b border-gray-100 pb-4">
                                    <div className="flex items-start gap-3 mb-3">
                                        <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center flex-shrink-0">
                                            <PersonIcon sx={{ fontSize: 24, color: 'white' }} />
                                        </div>
                                        <div className="flex-1">
                                            <p className="text-[15px] mb-1">{item.title}</p>
                                            <p className="text-[13px] text-gray-500">Chittaya • 1 ชั่วโมงที่แล้ว</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4 ml-13">
                                        <div className="flex items-center gap-1">
                                            <ThumbUpIcon sx={{ fontSize: 18, color: '#FF0000' }} />
                                            <span className="text-[15px] font-medium">{item.likes}</span>
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <ChatBubbleOutlineIcon sx={{ fontSize: 18, color: '#666' }} />
                                            <span className="text-[15px]">{item.comments}</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Instructor Section */}
                        <div className="pt-4 border-t border-gray-200">
                            <h3 className="text-[18px] font-bold mb-4">วิทยากร</h3>
                            <div className="flex items-start gap-4">
                                <div className="w-16 h-16 bg-gray-300 rounded-full flex items-center justify-center flex-shrink-0">
                                    <PersonIcon sx={{ fontSize: 40, color: 'white' }} />
                                </div>
                                <div>
                                    <h4 className="font-bold text-[16px] mb-2">วิทวัส ใจดี</h4>
                                    <p className="text-[14px] text-gray-600 leading-relaxed">
                                        ทนายความที่มีความเชี่ยวชาญด้านกฎหมายเทคโนโลยีและ AI
                                        ทำงานในวงการกฎหมายมากกว่า 10 ปี มีประสบการณ์ในการให้คำปรึกษา
                                        แก่องค์กรชั้นนำทั้งในและต่างประเทศ แนวทางการสอนเน้นการนำเสนอ
                                        เนื้อหาที่ซับซ้อนให้เข้าใจง่าย
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Course Materials */}
                        <div className="pt-4 border-t border-gray-200">
                            <h3 className="text-[18px] font-bold mb-2">สื่อการเรียน</h3>
                            <p className="text-[14px] text-gray-600 mb-4">ดาวน์โหลดเอกสารประกอบการเรียน</p>

                            <div className="grid grid-cols-3 gap-4 mb-4">
                                {[1, 2, 3].map((num) => (
                                    <div key={num} className="border-2 border-gray-200 rounded-lg p-6 text-center hover:border-gray-400 cursor-pointer transition-colors">
                                        <div className="w-16 h-16 bg-black rounded-full mx-auto mb-3 flex items-center justify-center">
                                            <span className="text-white text-[24px] font-bold">{num}</span>
                                        </div>
                                      <Link href="/student/homework" className="text-[14px] font-medium">การบรรยาย {num}</Link>
                                    </div>
                                ))}
                            </div>

                            <p className="text-center text-gray-400 text-[13px]">
                                เอกสารการเรียนจะปรากฏขึ้นที่นี่
                            </p>
                        </div>
                    </div>
                </div>
            </Container>
        </div>
    );
}
