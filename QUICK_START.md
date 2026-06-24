# ⚡ เริ่มต้นอย่างรวดเร็ว

## 1️⃣ ติดตั้ง Backend (5 นาที)

```bash
# เปิด Terminal / Command Prompt
# ไปที่โฟลเดอร์ backend
cd D:\Jaturong\foodreview\backend

# ติดตั้ง dependencies
npm install

# รันเซิร์ฟเวอร์
npm start
```

**ถ้าเห็นข้อความนี้แสดงว่าสำเร็จ:**
```
🍽️ Server กำลังทำงาน http://localhost:3050
```

## 2️⃣ เปิด Frontend (2 นาที)

```bash
# เปิด Terminal ใหม่
cd D:\Jaturong\foodreview\frontend

# ติดตั้ง dependencies
npm install

# รัน Frontend Server
npm start
```

**ถ้าเห็นข้อความนี้แสดงว่าสำเร็จ:**
```
Starting up http-server, serving ./
Hit CTRL-C to stop the server
http://127.0.0.1:5050
```

## 3️⃣ เปิดเว็บเบราว์เซอร์

```
http://localhost:5050
```

## 4️⃣ ทดสอบระบบ

1. ✅ ควรเห็นรายการอาหาร 5 รายการ
2. ✅ คลิกดาวเพื่อเลือกคะแนน
3. ✅ คลิก "ส่งคะแนน" 
4. ✅ ควรเห็นคะแนนเฉลี่ยเปลี่ยนแปลง

---

## ❌ ถ้าเกิดข้อผิดพลาด

### "Cannot find module 'express'"
```bash
cd backend
npm install
npm start
```

### "CORS error" / "localhost refused to connect"
- ตรวจสอบ Backend กำลังทำงาน (`http://localhost:3050/api/foods`)
- ปิด port 3050 อื่นๆ

### Frontend ไม่แสดงข้อมูล
1. เปิด Console (F12) ของเบราว์เซอร์
2. ดูข้อความแสดงข้อผิดพลาด
3. ตรวจสอบ Backend ว่ากำลังทำงาน

---

## 📁 ที่ตั้งไฟล์สำคัญ

```
D:\Jaturong\foodreview\
├── backend\
│   └── server.js          ← ไฟล์หลัก Backend
└── frontend\
    ├── index.html         ← ไฟล์หลัก Frontend
    ├── style.css          ← จัดแต่ง
    └── script.js          ← Logic
```

---

## 🎯 ขั้นตอนต่อไป

1. อ่าน **README.md** - เข้าใจระบบ
2. อ่าน **GUIDE.md** - เข้าใจโค้ด
3. ปรับแต่งอาหาร, สี, ฟังก์ชันต่างๆ
4. เพิ่มฟีเจอร์ใหม่

---

ถ้ามีปัญหา ดูหัวข้อ "❌ ถ้าเกิดข้อผิดพลาด" ด้านบน 💚
