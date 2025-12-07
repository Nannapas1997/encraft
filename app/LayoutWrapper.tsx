"use client";

import { usePathname } from "next/navigation";
import TeacherHeader from "@/app/teachers/components/Header/page";
import StudentHeader from "@/app/student/components/Header/page";
import AdminHeader from "@/app/admin/components/Header/page";
import Footer from "@/app/teachers/components/Footer/page";

export default function LayoutWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  // ซ่อน Layout ตอนหน้า Login/Register
  const hideLayout = pathname === "/signin" || pathname === "/signup";

  // ตรวจสอบ route type
  const isAdmin = pathname.startsWith("/admin");
  const isStudent = pathname.startsWith("/student");
  const isTeacher = pathname.startsWith("/teachers");

  // เลือก Header ตาม role
  const renderHeader = () => {
    if (hideLayout) return null;

    if (isAdmin) return <AdminHeader />;
    if (isStudent) return <StudentHeader />;
    if (isTeacher) return <TeacherHeader />;

    // Default fallback
    return <TeacherHeader />;
  };

  return (
    <>
      {renderHeader()}

      <main className="flex-grow px-6 py-4">{children}</main>

      {!hideLayout && <Footer />}
    </>
  );
}
