'use client';

import { Container, Button, Accordion, AccordionSummary, AccordionDetails } from "@mui/material";
import Image from 'next/image';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import PlayCircleOutlineIcon from '@mui/icons-material/PlayCircleOutline';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import PersonIcon from '@mui/icons-material/Person';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import StarIcon from '@mui/icons-material/Star';

export default function Course1() {
    return (
        <div className="bg-gray-50 min-h-screen">
            {/* Hero Section */}
            <div className="bg-black text-white">
                <Container maxWidth="lg" className="py-12">
                    <div className="grid grid-cols-1 md:grid-cols-5 gap-8 items-start">
                        {/* Left: Course Info */}
                        <div className="md:col-span-3">
                            <h1 className="text-[32px] font-bold mb-4 leading-tight">วงกฎหมายร่วมกับ AI 101</h1>
                            <p className="text-gray-300 text-[16px] mb-4 leading-relaxed">
                                เรียนรู้การใช้ AI ในวงการกฎหมาย พร้อมเทคนิคและเครื่องมือที่ทันสมัย
                            </p>
                            <div className="flex items-center gap-3 mb-4">
                                <div className="flex text-yellow-400">
                                    {[1, 2, 3, 4, 5].map(i => <StarIcon key={i} sx={{ fontSize: 18 }} />)}
                                </div>
                                <span className="text-yellow-400 font-bold text-[16px]">5.0</span>
                                <span className="text-gray-400 text-[14px]">(456 รีวิว)</span>
                            </div>
                            <p className="text-gray-300 text-[14px] mb-3">สร้างโดย <span className="font-semibold">อาจารย์สมชาย ใจดี</span></p>
                            <div className="flex items-center gap-2 text-[13px] text-gray-400">
                                <AccessTimeIcon sx={{ fontSize: 16 }} />
                                <span>อัปเดตล่าสุด มกราคม 2025</span>
                            </div>
                        </div>

                        {/* Right: Course Image & CTA */}
                        <div className="md:col-span-2">
                            <div className="bg-white rounded-xl overflow-hidden shadow-xl">
                                <div className="relative w-full h-[180px]">
                                    <Image
                                        src="/course-ai.jpg"
                                        fill
                                        alt="course"
                                        className="object-cover"
                                    />
                                </div>
                                <div className="p-4">
                                    <div className="flex items-baseline gap-2 mb-3">
                                        <span className="text-[28px] font-bold text-[#FF0000]">฿5,900</span>
                                        <span className="text-[16px] text-gray-400 line-through">฿8,900</span>
                                    </div>
                                    <Button
                                        fullWidth
                                        variant="contained"
                                        sx={{
                                            backgroundColor: '#FF0000',
                                            borderRadius: '8px',
                                            textTransform: 'none',
                                            fontSize: '16px',
                                            fontWeight: 'bold',
                                            height: '48px',
                                            '&:hover': {
                                                backgroundColor: '#CC0000',
                                            }
                                        }}
                                    >
                                        ซื้อคอร์สเรียน
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </div>
                </Container>
            </div>

            {/* คอร์สของคุณ Section */}
            <Container maxWidth="lg" className="py-8">
                <div className="bg-white rounded-2xl shadow-lg p-6">
                    <Button
                        fullWidth
                        variant="contained"
                        sx={{
                            backgroundColor: '#FF0000',
                            borderRadius: '12px',
                            textTransform: 'none',
                            fontSize: '20px',
                            fontWeight: 'bold',
                            height: '56px',
                            mb: 3,
                            '&:hover': {
                                backgroundColor: '#CC0000',
                            }
                        }}
                    >
                        คอร์สของคุณ
                    </Button>

                    {/* Progress Bar */}
                    <div className="flex items-center gap-4">
                        <div className="flex-1">
                            <div className="relative w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                                <div
                                    className="absolute top-0 left-0 h-full bg-gradient-to-r from-red-500 to-red-600 rounded-full transition-all duration-300"
                                    style={{ width: '1%' }}
                                ></div>
                            </div>
                            <p className="text-sm text-gray-500 mt-2">ความคืบหน้า: 1%</p>
                        </div>
                        <div className="flex-shrink-0">
                            <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
                                <span className="text-2xl">🏆</span>
                            </div>
                        </div>
                    </div>
                </div>
            </Container>

            <Container maxWidth="lg" className="py-10">
                {/* สิ่งที่คุณจะได้เรียนรู้ */}
                <div className="bg-white rounded-xl shadow-sm p-8 mb-8">
                    <h2 className="text-[26px] font-bold mb-6">สิ่งที่คุณจะได้เรียนรู้</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {[
                            'เข้าใจพื้นฐาน AI และการใช้งานในวงการกฎหมาย',
                            'ใช้เครื่องมือ AI ในการวิเคราะห์เอกสารทางกฎหมาย',
                            'เข้าใจกฎหมายและจริยธรรมที่เกี่ยวข้องกับ AI',
                            'ประยุกต์ใช้ AI ในการค้นคว้าและวิจัยกฎหมาย'
                        ].map((item, index) => (
                            <div key={index} className="flex items-start gap-3">
                                <CheckCircleIcon sx={{ color: '#22C55E', fontSize: 22, mt: 0.2, flexShrink: 0 }} />
                                <p className="text-[15px] leading-relaxed text-gray-700">{item}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* คอร์สนี้เหมาะกับใคร */}
                <div className="bg-white rounded-xl shadow-sm p-8 mb-8">
                    <h2 className="text-[26px] font-bold mb-6">คอร์สนี้เหมาะกับใคร</h2>
                    <div className="space-y-3">
                        {[
                            'นักกฎหมายที่ต้องการเรียนรู้เทคโนโลยี AI',
                            'นักศึกษากฎหมายที่สนใจนวัตกรรมและเทคโนโลยี',
                            'ผู้ที่ทำงานด้านกฎหมายและต้องการพัฒนาทักษะ'
                        ].map((item, index) => (
                            <div key={index} className="flex items-center gap-3">
                                <div className="w-2 h-2 bg-[#FF0000] rounded-full flex-shrink-0"></div>
                                <p className="text-[15px] text-gray-700">{item}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* เนื้อหาคอร์ส */}
                <div className="bg-white rounded-xl shadow-sm p-8 mb-8">
                    <h2 className="text-[26px] font-bold mb-2">เนื้อหาคอร์ส</h2>
                    <p className="text-gray-500 text-[14px] mb-6">6 หมวดหมู่ • 24 บทเรียน • 8 ชั่วโมง</p>

                    {/* Section 1 - Expanded */}
                    <Accordion
                        defaultExpanded
                        sx={{
                            mb: 2,
                            boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
                            border: 'none',
                            borderRadius: '8px !important',
                            '&:before': { display: 'none' },
                            overflow: 'hidden'
                        }}
                    >
                        <AccordionSummary
                            expandIcon={<ExpandMoreIcon sx={{ color: 'white' }} />}
                            sx={{
                                backgroundColor: '#FF0000',
                                color: 'white',
                                minHeight: '60px',
                                '&:hover': { backgroundColor: '#E60000' }
                            }}
                        >
                            <div className="flex items-center justify-between w-full pr-4">
                                <span className="font-bold text-[16px]">บทที่ 1: แนะนำ AI และกฎหมาย</span>
                                <span className="text-[13px] opacity-90">4 บทเรียน • 5 นาที</span>
                            </div>
                        </AccordionSummary>
                        <AccordionDetails sx={{ p: 0, backgroundColor: '#FAFAFA' }}>
                            <div className="divide-y divide-gray-100">
                                {[
                                    { title: 'เข้าใจพื้นฐาน AI และการใช้งานในวงการกฎหมาย', time: '01:05', preview: true },
                                    { title: 'ใช้เครื่องมือ AI ในการวิเคราะห์เอกสารทางกฎหมาย', time: '00:30', preview: false },
                                    { title: 'เข้าใจกฎหมายและจริยธรรมที่เกี่ยวข้องกับ AI', time: '00:47', preview: false },
                                    { title: 'ประยุกต์ใช้ AI ในการค้นคว้ากฎหมาย', time: '03:29', preview: false }
                                ].map((lesson, idx) => (
                                    <div key={idx} className="flex items-center justify-between px-4 py-3 hover:bg-white transition-colors">
                                        <div className="flex items-center gap-3 flex-1">
                                            <PlayCircleOutlineIcon sx={{ fontSize: 20, color: '#666' }} />
                                            <span className="text-[14px] text-gray-700">{lesson.title}</span>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            {lesson.preview && (
                                                <a href="/student/homework"><span className="text-[#FF0000] text-[13px] font-semibold">ดูตัวอย่าง</span></a>
                                            )}
                                            <span className="text-gray-500 text-[13px] w-12 text-right">{lesson.time}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </AccordionDetails>
                    </Accordion>

                    {/* Other Sections */}
                    {[
                        'บทที่ 2: AI ขั้นพื้นฐาน',
                        'บทที่ 3: AI ขั้นกลาง',
                        'บทที่ 4: AI ขั้นสูง',
                        'บทที่ 5: การประยุกต์ใช้',
                        'บทที่ 6: โปรเจคจริง'
                    ].map((title, index) => (
                        <Accordion
                            key={index}
                            sx={{
                                mb: 2,
                                boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
                                border: 'none',
                                borderRadius: '8px !important',
                                '&:before': { display: 'none' },
                                overflow: 'hidden'
                            }}
                        >
                            <AccordionSummary
                                expandIcon={<ExpandMoreIcon sx={{ color: 'white' }} />}
                                sx={{
                                    backgroundColor: '#FF0000',
                                    color: 'white',
                                    minHeight: '60px',
                                    '&:hover': { backgroundColor: '#E60000' }
                                }}
                            >
                                <div className="flex items-center justify-between w-full pr-4">
                                    <span className="font-bold text-[16px]">{title}</span>
                                    <span className="text-[13px] opacity-90">4 บทเรียน • 10 นาที</span>
                                </div>
                            </AccordionSummary>
                        </Accordion>
                    ))}
                </div>

                {/* วิทยากร */}
                <div className="bg-white rounded-xl shadow-sm p-8 mb-8">
                    <h2 className="text-[26px] font-bold mb-6">วิทยากร</h2>
                    <div className="flex items-start gap-5">
                        <div className="w-20 h-20 bg-gradient-to-br from-gray-400 to-gray-500 rounded-full flex items-center justify-center flex-shrink-0 shadow-md">
                            <PersonIcon sx={{ fontSize: 45, color: 'white' }} />
                        </div>
                        <div className="flex-1">
                            <h3 className="font-bold text-[20px] mb-1">อาจารย์สมชาย ใจดี</h3>
                            <p className="text-[#FF0000] text-[14px] font-medium mb-3">ผู้เชี่ยวชาญด้าน AI และกฎหมาย</p>
                            <p className="text-[14px] text-gray-600 leading-relaxed">
                                มีประสบการณ์ในการสอนและทำงานด้าน AI มากกว่า 10 ปี
                                เคยทำงานกับหลายองค์กรชั้นนำทั้งในและต่างประเทศ
                                มีความเชี่ยวชาญในการนำ AI มาประยุกต์ใช้ในวงการกฎหมายอย่างมีประสิทธิภาพ
                            </p>
                        </div>
                    </div>
                </div>

                {/* รีวิวจากผู้เรียน */}
                <div className="bg-white rounded-xl shadow-sm p-8">
                    <h2 className="text-[26px] font-bold mb-6">รีวิวจากผู้เรียน</h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
                        {[
                            { name: 'Nann Rosdiana', rating: 5, date: '3 สัปดาห์ที่แล้ว', text: 'คอร์สนี้ดีมาก เข้าใจง่าย อาจารย์สอนดีมาก' },
                            { name: 'John Smith', rating: 5, date: '1 เดือนที่แล้ว', text: 'ได้ความรู้เยอะมาก สามารถนำไปใช้ได้จริง' },
                            { name: 'Mary Jane', rating: 5, date: '2 สัปดาห์ที่แล้ว', text: 'แนะนำเลยครับ คุ้มค่ามาก' }
                        ].map((review, index) => (
                            <div key={index} className="border border-gray-200 rounded-lg p-5 hover:shadow-md transition-shadow">
                                <div className="flex items-center gap-3 mb-3">
                                    <div className="w-12 h-12 bg-gradient-to-br from-gray-300 to-gray-400 rounded-full flex items-center justify-center flex-shrink-0">
                                        <PersonIcon sx={{ fontSize: 28, color: 'white' }} />
                                    </div>
                                    <div>
                                        <p className="font-bold text-[15px]">{review.name}</p>
                                        <div className="flex text-yellow-400">
                                            {[...Array(review.rating)].map((_, i) => (
                                                <StarIcon key={i} sx={{ fontSize: 14 }} />
                                            ))}
                                        </div>
                                    </div>
                                </div>
                                <p className="text-[12px] text-gray-400 mb-2">{review.date}</p>
                                <p className="text-[14px] text-gray-700 leading-relaxed">{review.text}</p>
                            </div>
                        ))}
                    </div>

                    <div className="flex items-center justify-center gap-3 pt-4 border-t border-gray-200">
                        <Button
                            variant="outlined"
                            sx={{
                                borderColor: '#E5E7EB',
                                color: '#374151',
                                borderRadius: '20px',
                                textTransform: 'none',
                                fontSize: '14px',
                                px: 4,
                                py: 1,
                                '&:hover': {
                                    borderColor: '#D1D5DB',
                                    backgroundColor: '#F9FAFB',
                                }
                            }}
                        >
                            ดูรีวิวทั้งหมดจากผู้เรียน
                        </Button>
                        <span className="text-[14px] text-gray-500 font-medium">11/51</span>
                    </div>
                </div>
            </Container>
        </div>
    );
}
