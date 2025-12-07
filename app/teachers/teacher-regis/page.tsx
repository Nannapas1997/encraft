import Image from "next/image";
import "./teacher.css";
import { Container } from "@mui/material";
export default function teacherRegisPage() {
    return (
        <>
        <Container maxWidth="lg">
             <div className="grid grid-cols-3 mt-15 gap-6">
                   <a href="/teachers/set-profile"> <Image src="/Group90.svg" alt="group1" width="400" height="100" /></a>
                    <a href="/teachers/teacher-profile"><Image src="/Group91.svg" alt="group1" width="400" height="100" /></a>
                <a href="/teachers/study-group"><Image src="/Group92.svg" alt="group1" width="400" height="100" /></a>
            </div>
        </Container>
      
        </>
    )
}