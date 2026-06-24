# 🍽️ ระบบ Review อาหาร

ระบบ Review อาหารแบบง่ายสำหรับผู้เริ่มต้นศึกษา

## 📋 โครงสร้างโปรเจค

```
foodreview/
├── backend/          (API Server - Node.js + Express)
│   ├── server.js     (ไฟล์หลักของ API)
│   └── package.json  (Dependencies)
│
└── frontend/         (Web Interface - HTML, CSS, JavaScript)
    ├── index.html    (โครงสร้าง HTML)
    ├── style.css     (จัดแต่ง UI)
    └── script.js     (Logic JavaScript)
```

## 🚀 การเริ่มต้นใช้งาน

### ขั้นที่ 1: ติดตั้ง Backend

```bash
# ไปที่โฟลเดอร์ backend
cd backend

# ติดตั้ง dependencies
npm install

# รันเซิร์ฟเวอร์ API
npm start
```

เซิร์ฟเวอร์ API จะทำงานที่ `http://localhost:3050`

### ขั้นที่ 2: เปิด Frontend

```bash
# ไปที่โฟลเดอร์ frontend
cd frontend

# ติดตั้ง dependencies
npm install

# รัน Frontend Server
npm start
```

เปิดเว็บเบราว์เซอร์ไปที่ `http://localhost:5050`

## 📱 ฟีเจอร์

### Frontend
✅ แสดงรายการอาหาร  
✅ เลือกคะแนน 1-5 ดาว  
✅ ส่งคะแนนจากปุ่ม "ส่งคะแนน"  
✅ แสดงคะแนนเฉลี่ยของแต่ละอาหาร  
✅ ตกแต่งสีสวยน่าดู  

### Backend API
✅ `GET /api/foods` - ดึงข้อมูลอาหารทั้งหมด  
✅ `GET /api/foods/:id` - ดึงข้อมูลอาหารตามรหัส  
✅ `POST /api/foods/:id/review` - บันทึกคะแนน review  

## 🔧 วิธีการทำงาน

### แสดงอาหาร
```javascript
// Frontend ส่งคำขอ
fetch('http://localhost:3050/api/foods')

// Backend ส่งกลับ JSON
[
  { id: 1, name: 'ส้มตำ', rating: 4.5, reviewCount: 2 },
  { id: 2, name: 'ผัดไทย', rating: 4.2, reviewCount: 1 }
]
```

### ส่งคะแนน
```javascript
// Frontend ส่งคำขอ
fetch('http://localhost:3050/api/foods/1/review', {
  method: 'POST',
  body: JSON.stringify({ score: 5 })
})

// Backend บันทึกและส่งกลับข้อมูลอัพเดต
{ rating: 4.7, reviewCount: 3 }
```

## 💡 ตัวอย่างการปรับแต่ง

### เพิ่มอาหารใหม่
แก้ไขไฟล์ `backend/server.js` ส่วน `let foods = [...]`

```javascript
{
  id: 6,
  name: 'ไก่ทอด',
  description: 'กรอบนอกนุ่มใน',
  image: '🍗',
  rating: 0,
  reviewCount: 0
}
```

### เปลี่ยนสี
แก้ไขไฟล์ `frontend/style.css` ที่มีค่า `#ff6b35` (สีส้ม)

```css
/* เปลี่ยนสีส้มเป็นสีแดง */
background: linear-gradient(135deg, #e74c3c 0%, #e67e22 100%);
```

## 🎓 เหมาะสำหรับ

- ผู้เริ่มต้นเรียน Frontend & Backend
- เข้าใจการทำงาน Request/Response
- เข้าใจ REST API ขั้นพื้นฐาน
- เข้าใจ CORS

## 📝 หมายเหตุ

- ข้อมูลเก็บไว้ในตัวแปร (หากรีสตาร์ท server จะหายไป)
- ไม่มี Database ให้ใช้
- CORS เปิดให้ใช้ได้อย่างเต็มที่ (เฉพาะสำหรับการพัฒนา)

## 🎯 ขั้นต่อไป

หากต้องการเพิ่มเติม:
1. เพิ่ม Database (MongoDB, SQLite)
2. เพิ่ม User Authentication
3. เพิ่มรูปภาพอาหาร
4. เพิ่ม Comments ในแต่ละอาหาร
5. Deploy ไปยัง Server จริง

---

สนุกกับการพัฒนา! 🚀
