import Header from "../teachers/components/Header";
import Footer from "../teachers/components/Footer";

export default function TeacherLayout({ children }) {
  return (
    <>
      <Header />       
      {children}
      <Footer />       
    </>
  );
}