import { Container } from "@mui/material";
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

export default function AfterSlip() {
    return (
        <>
            <Container maxWidth="lg" className="py-16">
                <div className="flex flex-row justify-between items-center">
                    <div className="flex flex-row items-center">
                        <p className="w-12 h-12 bg-[#FF0000] rounded-full flex items-center justify-center text-white text-[30px] font-bold">1</p>
                        <p className="text-[#FF0000] flex items-center pl-4 text-[20px] font-medium">เลือกวิธีการชำระเงิน</p>
                    </div>

                    {/* เส้นขีดตรงกลาง */}
                    <div className="flex-1 mx-8 border-t-2 border-[#FF0000]"></div>

                    <div className="flex flex-row items-center">
                        <p className="w-12 h-12 bg-[#FF0000] rounded-full flex items-center justify-center text-white text-[30px] font-bold">2</p>
                        <p className="text-[#FF0000] flex items-center pl-4 text-[20px] font-medium">เสร็จสิ้น</p>
                    </div>
                </div>
            </Container>

            <Container maxWidth="md" className="mt-8">
                {/* กล่องแสดงความสำเร็จ */}
                <a href="/student/course1">  
                <div className="bg-[#FFE5E5] border-2 border-[#FF0000] rounded-[15px] py-20 px-16 text-center">
                    <div className="flex justify-center mb-8">
                        <div className="w-50 h-50 bg-[#FF0000] rounded-full flex items-center justify-center mb-10">
                            <CheckCircleIcon sx={{ fontSize: 50, color: 'white' }} />
                        </div>
                    </div>
                    <p className="text-[24px] font-medium text-black">
                        กดปุ่มอัพโหลดสำเร็จ ภายใน 10 วินาที
                    </p>
                </div>
                </a>
            </Container>
        </>
    );
}
