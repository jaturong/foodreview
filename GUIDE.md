# 📚 คู่มือเข้าใจโค้ด

## 🔙 Backend (server.js)

### 1. สร้าง Server
```javascript
const express = require('express');
const app = express();
const PORT = 3050;
```
- ใช้ `express` เพื่อสร้าง API Server
- ตั้งค่าให้ทำงานบนพอร์ต 3050

### 2. ตั้งค่า Middleware
```javascript
app.use(cors());
app.use(express.json());
```
- `cors()` - อนุญาตให้ Frontend และ Backend ต่างคนต่างเครื่องติดต่อกันได้
- `express.json()` - รับข้อมูล JSON จาก Request

### 3. เก็บข้อมูลอาหาร
```javascript
let foods = [
  {
    id: 1,
    name: 'ส้มตำ',
    description: 'อาหารไทยสดชื่นอร่อย',
    image: '🥗',
    rating: 0,
    reviewCount: 0
  }
];
```
- เก็บข้อมูลอาหารในตัวแปร `foods`
- ถ้ารีสตาร์ท server จะกลับมาเป็น 0

### 4. API: ดึงข้อมูลอาหารทั้งหมด
```javascript
app.get('/api/foods', (req, res) => {
  res.json(foods);
});
```
- เมื่อ Frontend ส่งคำขอ `GET /api/foods`
- ส่งกลับข้อมูลอาหารทั้งหมด เป็น JSON

### 5. API: ส่งคะแนน
```javascript
app.post('/api/foods/:id/review', (req, res) => {
  const { score } = req.body;
  
  // ตรวจสอบ score
  if (score < 1 || score > 5) {
    return res.status(400).json({ message: 'ให้คะแนน 1-5' });
  }
  
  // หาอาหารตามรหัส
  const food = foods.find(f => f.id === parseInt(req.params.id));
  
  // คำนวณคะแนนเฉลี่ย
  const totalScore = (food.rating * food.reviewCount) + score;
  food.reviewCount += 1;
  food.rating = Math.round((totalScore / food.reviewCount) * 10) / 10;
  
  res.json({ message: 'บันทึกสำเร็จ', food: food });
});
```

**ขั้นตอนการทำงาน:**
1. รับคะแนนจาก Frontend
2. ตรวจสอบว่า score อยู่ในช่วง 1-5
3. หาอาหารตามรหัส ID
4. คำนวณคะแนนเฉลี่ยใหม่
5. ส่งกลับข้อมูล

**ตัวอย่าง:**
```
อาหาร A: rating=4.0, reviewCount=2 (รวม: 8)
ให้คะแนน 5 ครั้งใหม่
rating = (8 + 5) / 3 = 4.33
```

---

## 🖥️ Frontend (script.js)

### 1. ตัวแปรสำคัญ
```javascript
const API_URL = 'http://localhost:3050/api';
let allFoods = [];
let selectedScores = {};
```
- `API_URL` - ที่อยู่ Backend API
- `allFoods` - เก็บข้อมูลอาหารที่ดึงมาจาก API
- `selectedScores` - เก็บคะแนนที่ผู้ใช้เลือก

### 2. โหลดข้อมูลอาหาร
```javascript
async function loadFoods() {
  const response = await fetch(`${API_URL}/foods`);
  allFoods = await response.json();
  renderFoods();
}
```
**ขั้นตอน:**
1. ส่ง HTTP GET request ไปยัง Backend
2. รอจนกว่าได้ response
3. แปลง response เป็น JSON
4. บันทึกข้อมูลลงตัวแปร `allFoods`
5. เรียก `renderFoods()` เพื่อแสดงบนหน้าเว็บ

### 3. เลือกคะแนน
```javascript
function selectScore(foodId, score) {
  selectedScores[foodId] = score;
  
  // อัปเดต UI ดาว
  const stars = document.querySelectorAll(`[data-food-id="${foodId}"]`);
  stars.forEach((star, index) => {
    if (index + 1 <= score) {
      star.classList.add('active');
    } else {
      star.classList.remove('active');
    }
  });
}
```
**ทำงาน:**
1. บันทึกคะแนนลงตัวแปร `selectedScores`
2. หา DOM element ของดาวทั้งหมด
3. ตั้งค่าให้ดาวที่ถูกเลือกมีสีเหลือง

### 4. ส่งคะแนนไปยัง API
```javascript
async function submitReview(foodId) {
  const score = selectedScores[foodId];
  
  const response = await fetch(`${API_URL}/foods/${foodId}/review`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ score: score })
  });
  
  const result = await response.json();
  allFoods[foodIndex] = result.food;
  renderFoods();
}
```
**ขั้นตอน:**
1. ส่ง HTTP POST request ไปยัง Backend
2. ส่งคะแนนเป็น JSON body
3. รอรับ response
4. อัปเดตข้อมูลอาหาร
5. เรียก `renderFoods()` เพื่อแสดงข้อมูลใหม่

### 5. แสดงข้อมูลบนหน้าเว็บ
```javascript
function renderFoods() {
  const foodsList = document.getElementById('foodsList');
  
  allFoods.forEach(food => {
    const foodCard = document.createElement('div');
    foodCard.className = 'food-card';
    foodCard.innerHTML = `...`;
    foodsList.appendChild(foodCard);
  });
}
```
**ทำงาน:**
1. หา element `foodsList`
2. สำหรับแต่ละอาหาร สร้าง HTML card
3. เพิ่มเข้าไปในหน้าเว็บ

---

## 🔄 Request/Response ตัวอย่าง

### ดึงข้อมูลอาหาร

**Frontend ส่ง:**
```
GET http://localhost:3050/api/foods
```

**Backend ตอบ:**
```json
[
  {
    "id": 1,
    "name": "ส้มตำ",
    "description": "อาหารไทยสดชื่นอร่อย",
    "image": "🥗",
    "rating": 4.5,
    "reviewCount": 2
  }
]
```

### ส่งคะแนน

**Frontend ส่ง:**
```
POST http://localhost:3050/api/foods/1/review
Content-Type: application/json

{ "score": 5 }
```

**Backend ตอบ:**
```json
{
  "message": "บันทึกคะแนนสำเร็จ",
  "food": {
    "id": 1,
    "name": "ส้มตำ",
    "rating": 4.67,
    "reviewCount": 3
  }
}
```

---

## 🎓 คำศัพท์ที่สำคัญ

| คำศัพท์ | ความหมาย |
|--------|---------|
| **API** | Application Programming Interface - ช่องทางสื่อสารระหว่าง Frontend และ Backend |
| **HTTP Request** | คำขอจาก Client (Frontend) ไปยัง Server (Backend) |
| **JSON** | รูปแบบข้อมูลที่ใช้สื่อสารระหว่าง Frontend-Backend |
| **CORS** | Cross-Origin Resource Sharing - อนุญาตให้ Domain ต่างกันติดต่อกัน |
| **async/await** | วิธีเขียนโค้ดที่รอให้ Task เสร็จก่อนทำต่อ |
| **fetch()** | ฟังก์ชัน JavaScript เพื่อส่ง HTTP Request |
| **DOM** | Document Object Model - โครงสร้าง HTML ที่ JavaScript สามารถอ่านแก้ไข |

---

## 💡 Tips สำหรับผู้เริ่มต้น

1. **ตรวจสอบ Console** - กด F12 เพื่อดูข้อผิดพลาด
2. **ใช้ Postman** - ทดสอบ API ได้ง่ายขึ้น
3. **อ่านข้อมูล Backend** - เข้าไปที่ `http://localhost:3050/api/foods` ด้วยเบราว์เซอร์
4. **ปรับโค้ดค่อยๆ** - ทดสอบตามขั้นตอน อย่ารอจนเสร็จทั้งหมด

---

สนุกกับการเรียนรู้! 🎉
