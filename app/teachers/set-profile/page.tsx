"use client";
import { useState } from "react";
import { IoArrowBackOutline } from "react-icons/io5";
import Image from "next/image";
import { MdEdit } from "react-icons/md";
import { FaCheckCircle, FaPen, FaTrash } from "react-icons/fa";
import { FaDownload } from "react-icons/fa";
export default function TeacherProfile4Page() {
    const [isEditing, setIsEditing] = useState(false);
    const [description, setDescription] = useState(
        "กราวนด์ศิลปากรแรงใจพาสตาออร์แกนิค อุปทาน ช็อปปิ้ง ไทยาชันตาคลอสเพียวโพลล์ ออดิทอเรียมพาร์ก"
    );
    const [email, setEmail] = useState(
        "abc@gmail.com"
    )
    const [tempEmail, setTempEmail] = useState(email);
    const [tempDescription, setTempDescription] = useState(description);

    const handleSaveEmail = () => {
        setEmail(tempEmail); // ✅ เซ็ตค่าจาก tempEmail ที่แก้ไขแล้ว
        setIsEditingEmail(false); // ✅ ปิดโหมดแก้ไขของ email
    };
    const handleSave = () => {
        setDescription(tempDescription);
        setIsEditing(false);
    };
    const [activeTab, setActiveTab] = useState("resume");

    const [items, setItems] = useState([
        {
            id: 1,
            year: "2001–2003",
            faculty: "คณะนิเทศศาสตร์ มหาวิทยาลัยกรุงเทพ",
            status: "ยืนยันแล้ว",
            university: "มหาวิทยาลัยเกษตรศาสตร์ วิทยาเขตบางเขน",
        },
    ]);



    const handleAdd = () => {
        const newItem = {
            id: Date.now(),
            year: "ปีที่เริ่ม–ปีที่จบ",
            faculty: "ชื่อคณะ/สาขา...",
            status: "รอตรวจสอบ",
            university: "ชื่อสถาบัน...",
        };
        setItems([...items, newItem]);
    };
    const [experince, setExperience] = useState(false);
    const [isEditingEmail, setIsEditingEmail] = useState(false);
    const [isEditingPhone, setIsEditingPhone] = useState(false);
    const [isEditingAddress, setIsEditingAddress] = useState(false);
    const [isEditingTimezone, setIsEditingTimezone] = useState(false);
  
    const [phone, setPhone] = useState("0856942131");
    const [tempPhone, setTempPhone] = useState(phone);
  
    const [timezone, setTimezone] = useState("Asia/Bangkok");
    const [tempTimezone, setTempTimezone] = useState(timezone);
  
    const [isNotificationOn, setIsNotificationOn] = useState(true);
  
    const [address, setAddress] = useState({
      country: "ไทย",
      province: "กรุงเทพมหานคร",
      detail: "คูปองดัก เหินหาวอคคอลเล็กชั่นเชิงบิดจูปิเตอร์ปัญญปุริฟาย กาโม่วงศ์นภาเทคนิค",
      zip: "10260",
    });
    const [tempAddress, setTempAddress] = useState(address);
  
    const handleSavePhone = () => {
      setPhone(tempPhone);
      setIsEditingPhone(false);
    };
  
    const handleSaveAddress = () => {
      setAddress(tempAddress);
      setIsEditingAddress(false);
    };
  
    const handleSaveTimezone = () => {
      setTimezone(tempTimezone);
      setIsEditingTimezone(false);
    };
    const [itemsEx, setItemsEx] = useState([
        {
            id: 1,
            years: "2004–2024",
            position: "ผู้สอน",
            status: "ยืนยันแล้ว",
            university: "มหาวิทยาลัยเกษตรศาสตร์ วิทยาเขตบางเขน",
        },
    ]);
    const handleAddExperience = () => {
        const newItem = {
            id: Date.now(),
            years: "ปีที่เริ่ม–ปีที่จบ",
            position: "ตำแหน่งงาน...",
            status: "รอตรวจสอบ",
            university: "ชื่อหน่วยงาน...",
          };
        setItemsEx([...itemsEx, newItem]);
    };
    const [password, setPassword] = useState("");
    return (
        <>
            <div className="bg-[#FF0000] h-56">
                <div className="flex flex-row justify-between">
                    <div className="flx flex-col">
                        <a href="/teachers/teacher-regis"><IoArrowBackOutline className="text-[50px] text-[#fff] ml-5 mt-10" /></a>
                        <p className="text-[30px] text-white ml-5 mt-10">ตั้งค่าโปรไฟล์</p>
                    </div>
                    <Image src="/profile.svg" alt="profile" width="200" height="200" />
                </div>
            </div>
            <div className="flex flex-col min-h-screen bg-[#F4F4F4] items-center justify-center px-6 py-10">
                {/* กล่องหลัก (เต็มหน้ากลางจอ) */}
                <div className="bg-white w-full max-w-5xl rounded-2xl shadow-lg p-8">
                    {/* ส่วนหัว */}
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-[22px] font-semibold text-gray-800">
                            Description
                        </h2>
                        <button
                            onClick={() => {
                                setTempDescription(description);
                                setIsEditing(true);
                            }}
                            className="text-gray-600 hover:text-black transition"
                        >
                            <MdEdit size={40} />
                        </button>
                    </div>

                    {/* กล่องข้อความ */}
                    {isEditing ? (
                        <textarea
                            value={tempDescription}
                            onChange={(e) => setTempDescription(e.target.value)}
                            rows={10}
                            className="w-full border border-gray-300 rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-black resize-none text-[16px]"
                        />
                    ) : (
                        <p className="text-[18px] text-gray-800 leading-relaxed font-medium whitespace-pre-line">
                            {description}
                        </p>
                    )}

                    {/* ปุ่มบันทึก */}
                    {isEditing && (
                        <div className="flex justify-end mt-6">
                            <button
                                onClick={handleSave}
                                className="bg-black text-white px-6 py-2 rounded-lg hover:bg-gray-800 transition"
                            >
                                บันทึก
                            </button>
                        </div>
                    )}
                </div>
                <div className="bg-white w-full max-w-5xl rounded-2xl shadow-md p-8 mt-15">
                    {/* Tabs Header */}
                    <div className="flex border-b border-gray-200 mb-6">
                        {[
                            { id: "resume", label: "ประวัติย่อ" },
                            { id: "experience", label: "ประสบการณ์การทำงาน" },
                            { id: "certificate", label: "ประกาศนียบัตร" },
                        ].map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`px-6 py-2 text-[16px] font-medium transition ${activeTab === tab.id
                                    ? "text-black border-b-4 border-[#FF0000]"
                                    : "text-gray-500 hover:text-black"
                                    }`}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>

                    {/* Tab Content */}
                    {activeTab === "resume" && (
                        <div className="space-y-6">
                            {/* ปุ่มเพิ่ม */}
                            <button
                                onClick={handleAdd}
                                className="flex items-center bg-[#FF0000] text-white px-4 py-2 rounded-md hover:bg-red-600 transition text-[15px]"
                            >
                                <MdEdit className="text-[30px]" /> เพิ่ม
                            </button>

                            {/* การ์ดข้อมูล */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-3">
                                {items.map((item) => (
                                    <div
                                        key={item.id}
                                        className="bg-white border border-gray-200 rounded-xl shadow-sm p-4 space-y-2"
                                    >
                                        <p className="text-[15px] text-gray-700 font-medium">{item.year}</p>
                                        <p className="text-[16px] font-semibold truncate">{item.faculty}</p>
                                        <div className="flex items-center text-gray-700">
                                            <FaCheckCircle className="text-black mr-1" size={14} />
                                            <span className="text-[14px]">{item.status}</span>
                                        </div>
                                        <p className="text-[14px] text-gray-500 truncate">{item.university}</p>

                                        <div className="flex justify-end space-x-2 mt-3">
                                            <FaPen className="text-blue-500 cursor-pointer hover:text-blue-700" />
                                            <FaTrash className="text-red-500 cursor-pointer hover:text-red-700" />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

{activeTab === "experience" && (
  <div className="space-y-6">
    {/* ปุ่มเพิ่ม */}
    <button
      onClick={handleAddExperience}
      className="flex items-center bg-[#FF0000] text-white px-4 py-2 rounded-md hover:bg-red-600 transition text-[15px]"
    >
      <MdEdit className="text-[30px]" /> เพิ่ม
    </button>

    {/* การ์ดข้อมูล (พื้นหลังขาว เหมือนรูป) */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-3">
      {itemsEx.map((item) => (
        <div
          key={item.id}
          className="bg-white border border-gray-200 rounded-2xl shadow-md p-5 w-full space-y-2 transition hover:shadow-lg"
        >
          {/* ปี */}
          <p className="text-[18px] font-medium text-gray-900">{item.years}</p>

          {/* ชื่อเกียรติบัตร */}
          <p className="text-[17px] font-semibold text-gray-900 truncate">
           {item.position}
          </p>

          {/* สถานะ */}
          <div className="flex items-center space-x-2 text-gray-800 mt-1">
            <FaCheckCircle className="text-black" size={18} />
            <span className="text-[15px] font-medium">{item.status}</span>
          </div>

          {/* ชื่อหน่วยงาน */}
          <p className="text-[15px] text-gray-700 mt-1">{item.university}</p>

          {/* ปุ่ม action */}
          <div className="flex justify-start space-x-3 mt-3">
            <button className="bg-gray-100 border border-gray-300 p-2 rounded-md hover:bg-gray-200 transition">
              <FaPen className="text-red-500" />
            </button>
            <button className="bg-gray-100 border border-gray-300 p-2 rounded-md hover:bg-gray-200 transition">
              <FaTrash className="text-red-500" />
            </button>
            <button className="bg-gray-100 border border-gray-300 p-2 rounded-md hover:bg-gray-200 transition">
              <FaDownload className="text-red-500" />
            </button>
          </div>
        </div>
      ))}
    </div>
  </div>
)}

                    {activeTab === "certificate" && (
                        <p className="text-gray-500 italic">ยังไม่มีข้อมูลประกาศนียบัตร</p>
                    )}
                </div>

                <div className="bg-white w-full max-w-5xl rounded-2xl  p-8 mt-15">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-[22px] font-semibold text-gray-800">E-mail</h2>
                        <button
                            onClick={() => {
                                setTempEmail(email);
                                setIsEditingEmail(true);
                            }}
                            className="text-gray-600 hover:text-black transition"
                        >
                            <MdEdit size={28} />
                        </button>
                    </div>

                    {isEditingEmail ? (
                        <textarea
                            value={tempEmail}
                            onChange={(e) => setTempEmail(e.target.value)}
                            rows={4}
                            className="w-full border border-gray-300 rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-black resize-none text-[16px]"
                        />
                    ) : (
                        <p className="text-[18px] text-gray-800 font-medium">{email}</p>
                    )}

                    {isEditingEmail && (
                        <div className="flex justify-end mt-6">
                            <button
                                onClick={handleSaveEmail}
                                className="bg-black text-white px-6 py-2 rounded-lg hover:bg-gray-800 transition"
                            >
                                บันทึก
                            </button>
                        </div>
                    )}
                </div>
        <div className="bg-white w-full max-w-5xl shadow-md rounded-2xl px-10 py-8 mt-15">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-[22px] font-semibold text-gray-800">เบอร์มือถือ</h2>
          <button
            onClick={() => {
              setTempPhone(phone);
              setIsEditingPhone(true);
            }}
            className="text-gray-600 hover:text-black transition"
          >
            <MdEdit size={26} />
          </button>
        </div>

        {isEditingPhone ? (
          <input
            type="text"
            value={tempPhone}
            onChange={(e) => setTempPhone(e.target.value)}
            className="w-full border border-gray-300 rounded-lg p-4 focus:ring-2 focus:ring-black outline-none text-[16px]"
          />
        ) : (
          <p className="text-[18px] text-gray-700">{phone}</p>
        )}

        {isEditingPhone && (
          <div className="flex justify-end mt-6">
            <button
              onClick={handleSavePhone}
              className="bg-black text-white px-6 py-2 rounded-lg hover:bg-gray-800 transition"
            >
              บันทึก
            </button>
          </div>
        )}
      </div>

      {/* ===== Address ===== */}
      <div className="bg-white w-full max-w-5xl shadow-md rounded-2xl px-10 py-8 mt-15">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-[22px] font-semibold text-gray-800">ที่อยู่</h2>
          <button
            onClick={() => {
              setTempAddress(address);
              setIsEditingAddress(true);
            }}
            className="text-gray-600 hover:text-black transition"
          >
            <MdEdit size={26} />
          </button>
        </div>

        {isEditingAddress ? (
          <div className="space-y-4">
            <input
              type="text"
              value={tempAddress.country}
              onChange={(e) =>
                setTempAddress({ ...tempAddress, country: e.target.value })
              }
              placeholder="ประเทศ"
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-black outline-none"
            />
            <input
              type="text"
              value={tempAddress.province}
              onChange={(e) =>
                setTempAddress({ ...tempAddress, province: e.target.value })
              }
              placeholder="จังหวัด"
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-black outline-none"
            />
            <textarea
              value={tempAddress.detail}
              onChange={(e) =>
                setTempAddress({ ...tempAddress, detail: e.target.value })
              }
              rows={3}
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-black outline-none resize-none"
            />
            <input
              type="text"
              value={tempAddress.zip}
              onChange={(e) =>
                setTempAddress({ ...tempAddress, zip: e.target.value })
              }
              placeholder="รหัสไปรษณีย์"
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-black outline-none"
            />

            <div className="flex justify-end">
              <button
                onClick={handleSaveAddress}
                className="bg-black text-white px-6 py-2 rounded-lg hover:bg-gray-800 transition"
              >
                บันทึก
              </button>
            </div>
          </div>
        ) : (
          <div className="text-gray-800 text-[18px] space-y-1">
            <p>ประเทศ : {address.country}</p>
            <p>จังหวัด : {address.province}</p>
            <p>ที่อยู่ : {address.detail}</p>
            <p>รหัสไปรษณีย์ : {address.zip}</p>
          </div>
        )}
      </div>

      {/* ===== Timezone ===== */}
      <div className="bg-white w-full max-w-5xl shadow-md rounded-2xl px-10 py-8 mt-15">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-[22px] font-semibold text-gray-800">เขตเวลา</h2>
          <button
            onClick={() => {
              setTempTimezone(timezone);
              setIsEditingTimezone(true);
            }}
            className="text-gray-600 hover:text-black transition"
          >
            <MdEdit size={26} />
          </button>
        </div>

        {isEditingTimezone ? (
          <select
            value={tempTimezone}
            onChange={(e) => setTempTimezone(e.target.value)}
            className="w-full border border-gray-300 rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-black"
          >
            <option value="Asia/Bangkok">Asia/Bangkok</option>
            <option value="Asia/Tokyo">Asia/Tokyo</option>
            <option value="Europe/London">Europe/London</option>
            <option value="America/New_York">America/New_York</option>
          </select>
        ) : (
          <p className="text-[18px] text-gray-800">{timezone}</p>
        )}

        {isEditingTimezone && (
          <div className="flex justify-end mt-6">
            <button
              onClick={handleSaveTimezone}
              className="bg-black text-white px-6 py-2 rounded-lg hover:bg-gray-800 transition"
            >
              บันทึก
            </button>
          </div>
        )}
      </div>

      {/* ===== Notification ===== */}
      <div className="bg-white w-full max-w-5xl shadow-md rounded-2xl px-10 py-8 flex justify-between items-center mt-15">
        <h2 className="text-[22px] font-semibold text-gray-800">การแจ้งเตือน</h2>
        <div
          className={`w-14 h-8 flex items-center rounded-full p-1 cursor-pointer transition ${
            isNotificationOn ? "bg-red-500" : "bg-gray-300"
          }`}
          onClick={() => setIsNotificationOn(!isNotificationOn)}
        >
          <div
            className={`bg-white w-6 h-6 rounded-full shadow transform transition ${
              isNotificationOn ? "translate-x-6" : ""
            }`}
          ></div>
        </div>
      </div>

      {/* ===== Change Password ===== */}
      <div className="bg-white w-full max-w-5xl shadow-md rounded-2xl px-10 py-8 mt-15">
        <h2 className="text-[22px] font-semibold mb-4 text-gray-800">
          เปลี่ยนรหัสผ่าน
        </h2>
        <div className="flex flex-col sm:flex-row sm:space-x-3 space-y-3 sm:space-y-0">
          <input
            type="password"
            placeholder="ระบุรหัสผ่านใหม่"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="flex-1 border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-black outline-none"
          />
          <button className="bg-black text-white px-6 py-2 rounded-lg hover:bg-gray-800 transition">
            เปลี่ยนรหัสผ่าน
          </button>
        </div>
        <p className="text-gray-500 text-[14px] mt-2">
          โปรดป้อนรหัสผ่านเพื่อทำการรีเซ็ตรหัสผ่าน
        </p>
      </div>
    </div>
  
        </>
    );
}