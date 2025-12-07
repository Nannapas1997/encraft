import { Container, TextField, Checkbox, FormControlLabel, Button } from "@mui/material";
import Radio from '@mui/material/Radio';
import Image from 'next/image';
import './pre-pay.css';

export default function PrePay() {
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
                        <p className="w-10 h-10 bg-[#E0E0E0] border border-[#E0E0E0] rounded-full flex items-center justify-center text-[#A19E9E] text-[25px]">2</p>
                        <p className="text-[#E0E0E0] flex items-center pl-8 text-[25px]">เสร็จสิ้น</p>
                    </div>
                </div>
            </Container>

            <Container maxWidth="md" className="mt-8">
                {/* ชำระเงินผ่านธนาคาร */}
                <div className="w-full h-20 border-3 border-[#FF0000] rounded-[15px] radio-container mb-6">
                    <input type="radio" id="bank" name="payment_method" value="bank" />
                    <label htmlFor="bank" className="text-[25px]">ชำระเงินผ่านธนาคาร</label>
                </div>

                {/* เครดิต / เดบิตการ์ด */}
                <div className="w-full border-3 border-[#FF0000] rounded-[15px] p-6">
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center">
                            <input type="radio" id="credit" name="payment_method" value="credit" defaultChecked className="w-6 h-6" />
                            <label htmlFor="credit" className="text-[25px] ml-3">เครดิต / เดบิตการ์ด</label>
                        </div>
                        <div className="flex gap-2">
                            <Image src="/visa.png" width={60} height={40} alt="visa" className="object-contain" />
                            <Image src="/mastercard.png" width={60} height={40} alt="mastercard" className="object-contain" />
                        </div>
                    </div>

                    {/* ฟอร์มกรอกข้อมูลบัตร */}
                    <div className="space-y-4">
                        {/* เลขหน้าบัตร 16 หลัก */}
                        <div>
                            <label className="block text-[18px] mb-2">เลขหน้าบัตร 16 หลัก</label>
                            <TextField
                                fullWidth
                                placeholder="1234 1234 1234 1234"
                                variant="outlined"
                                inputProps={{ maxLength: 19 }}
                                sx={{
                                    '& .MuiOutlinedInput-root': {
                                        borderRadius: '10px',
                                        backgroundColor: '#F5F5F5',
                                    }
                                }}
                            />
                        </div>

                        {/* ชื่อเจ้าของบัตร */}
                        <div>
                            <label className="block text-[18px] mb-2">ชื่อเจ้าของบัตร</label>
                            <TextField
                                fullWidth
                                placeholder="ชื่อเจ้าของบัตร"
                                variant="outlined"
                                sx={{
                                    '& .MuiOutlinedInput-root': {
                                        borderRadius: '10px',
                                        backgroundColor: '#F5F5F5',
                                    }
                                }}
                            />
                        </div>

                        {/* วันที่หมดอายุ และ CVV */}
                        <div className="flex gap-4">
                            <div className="flex-1">
                                <label className="block text-[18px] mb-2">วันที่หมดอายุ</label>
                                <TextField
                                    fullWidth
                                    placeholder="ดด/ปป"
                                    variant="outlined"
                                    inputProps={{ maxLength: 5 }}
                                    sx={{
                                        '& .MuiOutlinedInput-root': {
                                            borderRadius: '10px',
                                            backgroundColor: '#F5F5F5',
                                        }
                                    }}
                                />
                            </div>
                            <div className="flex-1">
                                <label className="block text-[18px] mb-2">CVV</label>
                                <TextField
                                    fullWidth
                                    placeholder="CVV"
                                    variant="outlined"
                                    inputProps={{ maxLength: 3 }}
                                    sx={{
                                        '& .MuiOutlinedInput-root': {
                                            borderRadius: '10px',
                                            backgroundColor: '#F5F5F5',
                                        }
                                    }}
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* ปุ่มจ่ายเงินค่าคอร์ส */}
                <a href="/student/post-pay">
                 <Button
                    fullWidth
                    variant="contained"
                    className="mt-6 h-16 text-[25px]"
                    sx={{
                        backgroundColor: '#FF0000',
                        borderRadius: '10px',
                        textTransform: 'none',
                        fontSize: '25px',
                        fontWeight: 'bold',
                        marginTop: '20px',
                        '&:hover': {
                            backgroundColor: '#CC0000',
                        }
                    }}
                >
                    จ่ายเงินค่าคอร์ส | ฿5,900
                </Button>
                </a>
               

                {/* Checkbox ยอมรับเงื่อนไข */}
                <div className="mt-4 flex justify-center">
                    <FormControlLabel
                        control={<Checkbox sx={{ color: '#FF0000', '&.Mui-checked': { color: '#FF0000' } }} />}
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