import { Container } from "@mui/material";
import Image from "next/image";
export default function Footer() {
    return (
        <footer className="relative w-full bg-black text-white py-6 ">
            <Container maxWidth="xl">
                <div className="grid grid-cols-1 md:grid-cols-3  items-center">
                    <div className="block mx-auto">
                        <Image src="/logo_footer.svg" alt="Encraft logo" width={80} height={30} />
                        <p className="text-white mt-6">
                            721 ซ.บางรัก9 ถ.จตุจักร แขวงจตุจักร <br />
                            กรุงเทพมหานคร 10220
                        </p>
                    </div>
                    <div className="flex flex-col mt-5 block mx-auto">
                        <div className="flex flex-row gap-4">
                            <Image src="/phone.svg" alt="phone" width="20" height="30" />
                            <p className="text-white">088-721-5869</p>
                        </div>
                        <div className="flex flex-row gap-4 mt-5">
                            <Image src="/mail.svg" alt="mail" width="20" height="30" />
                            <p className="text-white">admin@encraft.com</p>
                        </div>
                        <div className="flex flex-row gap-5">
                            <Image src="/line.svg" alt="line" width="20" height="30" className="mt-5" />
                            <Image src="/facebook.svg" alt="facebook" width="20" height="30" className="mt-5" />
                            <Image src="/insta.svg" alt="instagram" width="20" height="30" className="mt-5" />
                            <Image src="/x.svg" alt="x" width="20" height="30" className="mt-5" />
                        </div>
                       
                    </div>
                    <div className="mt-5 block mx-auto ิ">
                            <p className="text-white text-[20px]">ข้อกำหนด</p>
                            <p className="text-white text-[20px] mt-3">นโยบายความเป็นส่วนตัว</p>
                            <p className="text-white text-[20px] mt-3">การตั้งค่าคุกกี้</p>
                        </div>
                    <div />
                </div>
                <div className="mt-8 border-t border-white/10 pt-4">
                    <p className="text-center text-sm text-white">
                        Copyright © {new Date().getFullYear()} Encraft. All Rights Reserved.
                    </p>
                </div>
            </Container>
        </footer>
    );
}