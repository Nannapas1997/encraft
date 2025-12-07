import { Container, TextField, Checkbox, FormControlLabel, Card } from "@mui/material";
import Radio from '@mui/material/Radio';
import Image from 'next/image';

export default function PostPay() {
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

            <Container maxWidth="md" className="py-8">
                {/* ชำระเงินผ่านธนาคาร */}
                <div className="w-full border-2 border-[#FF0000] rounded-[15px] p-4 mb-4">
                    <div className="flex items-center">
                        <input type="radio" id="bank" name="payment_method" value="bank" className="w-5 h-5" />
                        <label htmlFor="bank" className="text-[20px] ml-3">ชำระเงินผ่านธนาคาร</label>
                    </div>
                </div>

                {/* เครดิต / เดบิตการ์ด */}
                <div className="w-full border-2 border-[#FF0000] rounded-[15px] p-6 mb-6">
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center">
                            <input type="radio" id="credit" name="payment_method" value="credit" defaultChecked className="w-5 h-5" />
                            <label htmlFor="credit" className="text-[20px] ml-3">เครดิต / เดบิต การ์ด</label>
                        </div>
                        <div className="flex gap-2">
                            <Image src="/visa.png" width={50} height={30} alt="visa" className="object-contain" />
                            <Image src="/mastercard.png" width={50} height={30} alt="mastercard" className="object-contain" />
                        </div>
                    </div>

                    {/* ฟอร์มกรอกข้อมูลบัตร */}
                    <div className="space-y-4">
                        {/* เลขหน้าบัตร 16 หลัก */}
                        <div>
                            <label className="block text-[16px] mb-2 font-medium">เลขหน้าบัตร 16 หลัก</label>
                            <TextField
                                fullWidth
                                defaultValue="5678 1245 3520 7890"
                                variant="outlined"
                                inputProps={{ maxLength: 19 }}
                                sx={{
                                    '& .MuiOutlinedInput-root': {
                                        borderRadius: '8px',
                                        backgroundColor: 'white',
                                        '& fieldset': {
                                            borderColor: '#E0E0E0',
                                        },
                                    }
                                }}
                            />
                        </div>

                        {/* ชื่อเจ้าของบัตร */}
                        <div>
                            <label className="block text-[16px] mb-2 font-medium">ชื่อเจ้าของบัตร</label>
                            <TextField
                                fullWidth
                                defaultValue="ลลิตา รักชาติไทย"
                                variant="outlined"
                                sx={{
                                    '& .MuiOutlinedInput-root': {
                                        borderRadius: '8px',
                                        backgroundColor: 'white',
                                        '& fieldset': {
                                            borderColor: '#E0E0E0',
                                        },
                                    }
                                }}
                            />
                        </div>

                        {/* วันที่หมดอายุ และ CVV */}
                        <div className="flex gap-4">
                            <div className="flex-1">
                                <label className="block text-[16px] mb-2 font-medium">วันที่หมดอายุ</label>
                                <TextField
                                    fullWidth
                                    defaultValue="06/23"
                                    variant="outlined"
                                    inputProps={{ maxLength: 5 }}
                                    sx={{
                                        '& .MuiOutlinedInput-root': {
                                            borderRadius: '8px',
                                            backgroundColor: 'white',
                                            '& fieldset': {
                                                borderColor: '#E0E0E0',
                                            },
                                        }
                                    }}
                                />
                            </div>
                            <div className="flex-1">
                                <label className="block text-[16px] mb-2 font-medium">CVV</label>
                                <TextField
                                    fullWidth
                                    defaultValue="379"
                                    variant="outlined"
                                    inputProps={{ maxLength: 3 }}
                                    sx={{
                                        '& .MuiOutlinedInput-root': {
                                            borderRadius: '8px',
                                            backgroundColor: 'white',
                                            '& fieldset': {
                                                borderColor: '#E0E0E0',
                                            },
                                        }
                                    }}
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* ตะกร้าสินค้าของคุณ */}
                <div className="mb-6">
                    <h3 className="text-[18px] font-medium mb-4">ตะกร้าสินค้าของคุณ (1)</h3>

                    <div className="flex gap-4 p-4 border border-gray-200 rounded-lg">
                        <a href="/student/slip">
                            <Image
                                src="/course-ai.jpg"
                                width={180}
                                height={120}
                                alt="course"
                                className="rounded-lg object-cover"
                            />
                        </a>
                        <div className="flex-1">
                            <h4 className="text-[18px] font-medium mb-2">วงกฎหมายร่วมกับ AI 101</h4>
                            <p className="text-[20px] font-bold text-[#FF0000]">฿ 5,900</p>
                        </div>
                    </div>
                </div>

                {/* Checkbox ยอมรับเงื่อนไข */}
                <div className="mb-4">
                    <FormControlLabel
                        control={
                            <Checkbox
                                defaultChecked
                                sx={{
                                    color: '#FF0000',
                                    '&.Mui-checked': { color: '#FF0000' }
                                }}
                            />
                        }
                        label={
                            <span className="text-[14px]">
                                ถ้าคลิกแล้ว แปลว่าคุณยอมรับในข้อตกลงและเงื่อนไขความเป็นส่วนตัว
                            </span>
                        }
                    />
                </div>
            </Container>
        </>
    );
}
