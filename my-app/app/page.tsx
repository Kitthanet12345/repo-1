"use client"; // จำเป็นต้องใส่บรรทัดนี้ เพื่อให้ใช้ State และโต้ตอบกับผู้ใช้ได้

import { useState, useRef } from "react";

export default function Home() {
  // 📌 สร้าง State เพื่อเก็บข้อมูลที่สามารถเปลี่ยนแปลงได้
  const [imageSrc, setImageSrc] = useState("/my-profile.png");
  const [motto, setMotto] = useState("Hello world! ยินดีต้อนรับสู่หน้าโปรไฟล์ของผม");
  const [isEditing, setIsEditing] = useState(false);

  // 📌 ใช้สำหรับอ้างอิงถึงปุ่มเลือกไฟล์ที่ถูกซ่อนไว้
  const fileInputRef = useRef<HTMLInputElement>(null);

  // ฟังก์ชันจัดการเมื่อผู้ใช้เลือกรูปภาพใหม่
  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file); // แปลงไฟล์รูปในเครื่องให้เป็น URL ชั่วคราว
      setImageSrc(imageUrl);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-100 to-purple-200 flex items-center justify-center p-4">
      
      <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl p-8 max-w-md w-full text-center transform transition duration-500 hover:-translate-y-2 hover:shadow-purple-500/30">
        
        {/* 📌 ส่วนที่ 1: เปลี่ยนรูปภาพ */}
        <div className="flex justify-center mb-6">
          <input 
            type="file" 
            accept="image/*" 
            className="hidden" 
            ref={fileInputRef} 
            onChange={handleImageUpload} 
          />
          <div 
            className="relative w-48 h-48 rounded-full overflow-hidden border-4 border-white shadow-lg bg-gray-100 flex items-center justify-center cursor-pointer group"
            onClick={() => fileInputRef.current?.click()} // เมื่อคลิกรูป จะไปเรียกปุ่มเลือกไฟล์ที่ซ่อนอยู่
          >
            {/* ใช้แท็ก img ธรรมดาแทน Image ของ Next.js เพื่อให้รองรับรูปที่อัปโหลดสดๆ ได้ง่าย */}
            <img
              src={imageSrc}
              alt="Profile"
              className="object-cover w-full h-full group-hover:brightness-75 transition duration-300"
            />
            {/* เลเยอร์สีดำบางๆ พร้อมข้อความ "เปลี่ยนรูป" จะโผล่มาตอนเอาเมาส์ชี้ */}
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition duration-300">
              <span className="bg-black/60 text-white text-sm font-medium px-3 py-1 rounded-full backdrop-blur-sm">
                📷 เปลี่ยนรูป
              </span>
            </div>
          </div>
        </div>

        {/* ข้อมูลส่วนตัว (คงที่) */}
        <h1 className="text-3xl font-extrabold text-gray-800 tracking-tight mb-2">
          Kitthanet Thanaphiriyaphon
        </h1>
        <div className="mb-4">
          <span className="bg-indigo-100 text-indigo-700 font-bold px-4 py-1.5 rounded-full text-sm tracking-wide shadow-sm">
            ID: 673450392-2
          </span>
        </div>
        <div className="w-2/3 h-px bg-gray-200 mx-auto my-5"></div>
        <h3 className="text-gray-500 font-medium mb-4">
          Software Engineering Student
        </h3>
        
        {/* 📌 ส่วนที่ 2: แก้ไขคำแนะนำตัว */}
        <div className="min-h-[80px]">
          {isEditing ? (
            // โหมดกำลังแก้ไข (แสดงช่องให้พิมพ์)
            <div className="flex flex-col gap-2">
              <textarea
                value={motto}
                onChange={(e) => setMotto(e.target.value)}
                className="w-full p-2 border-2 border-indigo-200 rounded-lg text-sm text-center focus:outline-none focus:border-indigo-500 bg-indigo-50/50"
                rows={2}
              />
              <button 
                onClick={() => setIsEditing(false)}
                className="mx-auto bg-indigo-600 text-white text-xs font-bold px-6 py-1.5 rounded-full hover:bg-indigo-700 transition"
              >
                บันทึก
              </button>
            </div>
          ) : (
            // โหมดแสดงผลปกติ (คลิกเพื่อเข้าโหมดแก้ไข)
            <div 
              className="relative p-3 rounded-xl hover:bg-indigo-50 cursor-pointer transition group"
              onClick={() => setIsEditing(true)}
            >
              <p className="text-gray-600 italic text-sm">
                "{motto}"
              </p>
              {/* ข้อความบอกให้คลิกเพื่อแก้ไข จะแสดงเมื่อเอาเมาส์ชี้ */}
              <div className="absolute -top-3 -right-2 opacity-0 group-hover:opacity-100 transition">
                <span className="bg-white border shadow-sm text-gray-500 text-[10px] px-2 py-0.5 rounded-full font-medium">
                  ✏️ คลิกเพื่อแก้ไข
                </span>
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}