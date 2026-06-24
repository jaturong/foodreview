const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3050;

// Middleware
app.use(cors());
app.use(express.json());

// ข้อมูลอาหาร (เก็บชั่วคราวในตัวแปร)
let foods = [
  {
    id: 1,
    name: 'ส้มตำ',
    description: 'อาหารไทยสดชื่นอร่อย',
    image: '🥗',
    rating: 0,
    reviewCount: 0
  },
  {
    id: 2,
    name: 'ผัดไทย',
    description: 'ก้อยเหนียวหอมกลิ่นจาก',
    image: '🍜',
    rating: 0,
    reviewCount: 0
  },
  {
    id: 3,
    name: 'แกงแดง',
    description: 'ร้อนแรงเครื่องแกงหอม',
    image: '🍲',
    rating: 0,
    reviewCount: 0
  },
  {
    id: 4,
    name: 'ข้าวหมูแดง',
    description: 'หมูสดชุ่มน้ำปลา',
    image: '🍚',
    rating: 0,
    reviewCount: 0
  },
  {
    id: 5,
    name: 'น้ำพริกปลาทู',
    description: 'เค็มอร่อยกับผักสด',
    image: '🌶️',
    rating: 0,
    reviewCount: 0
  }
];

// API: ดึงข้อมูลอาหารทั้งหมด
app.get('/api/foods', (req, res) => {
  res.json(foods);
});

// API: ดึงข้อมูลอาหารตามรหัส
app.get('/api/foods/:id', (req, res) => {
  const food = foods.find(f => f.id === parseInt(req.params.id));
  if (!food) {
    return res.status(404).json({ message: 'ไม่พบข้อมูลอาหาร' });
  }
  res.json(food);
});

// API: เพิ่มคะแนน review
app.post('/api/foods/:id/review', (req, res) => {
  const { score } = req.body;

  // ตรวจสอบข้อมูล
  if (score === undefined || score < 1 || score > 5) {
    return res.status(400).json({ message: 'กรุณาให้คะแนน 1-5' });
  }

  // หาอาหารตามรหัส
  const food = foods.find(f => f.id === parseInt(req.params.id));
  if (!food) {
    return res.status(404).json({ message: 'ไม่พบข้อมูลอาหาร' });
  }

  // คำนวณคะแนนเฉลี่ย
  const totalScore = (food.rating * food.reviewCount) + score;
  food.reviewCount += 1;
  food.rating = Math.round((totalScore / food.reviewCount) * 10) / 10;

  res.json({
    message: 'บันทึกคะแนนสำเร็จ',
    food: food
  });
});

// เริ่มเซิร์ฟเวอร์
app.listen(PORT, () => {
  console.log(`🍽️ Server กำลังทำงาน http://localhost:${PORT}`);
});
