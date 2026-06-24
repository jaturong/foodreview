const API_URL = 'http://localhost:3050/api';

// ตัวแปรสำหรับเก็บข้อมูล
let allFoods = [];
let selectedScores = {}; // { foodId: score }

// เมื่อหน้าเว็บโหลด
window.addEventListener('DOMContentLoaded', () => {
  loadFoods();
});

// ฟังก์ชัน: ดึงข้อมูลอาหารจาก API
async function loadFoods() {
  try {
    const response = await fetch(`${API_URL}/foods`);

    if (!response.ok) {
      throw new Error('ไม่สามารถเรียกข้อมูลได้');
    }

    allFoods = await response.json();
    renderFoods();

    // ซ่อน loading
    document.getElementById('loading').style.display = 'none';
  } catch (error) {
    console.error('Error:', error);
    showError('ไม่สามารถเรียกข้อมูลอาหารได้ ❌');
    document.getElementById('loading').style.display = 'none';
  }
}

// ฟังก์ชัน: แสดงข้อความแสดงข้อผิดพลาด
function showError(message) {
  const errorMsg = document.getElementById('errorMsg');
  errorMsg.textContent = message;
  errorMsg.style.display = 'block';

  // ซ่อนหลังจาก 3 วินาที
  setTimeout(() => {
    errorMsg.style.display = 'none';
  }, 3000);
}

// ฟังก์ชัน: แสดงแสตร์ (ดาว)
function renderStars(foodId, selectedScore = 0) {
  let starsHTML = '';

  for (let i = 1; i <= 5; i++) {
    const isActive = i <= selectedScore ? 'active' : '';
    starsHTML += `<span class="star ${isActive}" onclick="selectScore(${foodId}, ${i})" data-food-id="${foodId}">⭐</span>`;
  }

  return starsHTML;
}

// ฟังก์ชัน: เลือกคะแนน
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

// ฟังก์ชัน: ส่งคะแนน review ไป API
async function submitReview(foodId) {
  const score = selectedScores[foodId];

  // ตรวจสอบว่าเลือกคะแนนหรือไม่
  if (!score) {
    showError('กรุณาเลือกคะแนนก่อน ⭐');
    return;
  }

  try {
    const response = await fetch(`${API_URL}/foods/${foodId}/review`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ score: score })
    });

    if (!response.ok) {
      throw new Error('ไม่สามารถส่งคะแนนได้');
    }

    const result = await response.json();

    // อัปเดตข้อมูลอาหาร
    const foodIndex = allFoods.findIndex(f => f.id === foodId);
    if (foodIndex !== -1) {
      allFoods[foodIndex] = result.food;
    }

    // อัปเดต UI
    renderFoods();

    // ล้างการเลือก
    delete selectedScores[foodId];

    // แสดงข้อความสำเร็จ
    const errorMsg = document.getElementById('errorMsg');
    errorMsg.style.background = '#2ecc71';
    errorMsg.textContent = 'บันทึกคะแนนสำเร็จ ✅';
    errorMsg.style.display = 'block';

    setTimeout(() => {
      errorMsg.style.display = 'none';
    }, 2000);

  } catch (error) {
    console.error('Error:', error);
    showError('ไม่สามารถส่งคะแนนได้ ❌');
  }
}

// ฟังก์ชัน: รีเซตคะแนน
function resetScore(foodId) {
  delete selectedScores[foodId];

  // ล้างดาวทั้งหมด
  const stars = document.querySelectorAll(`[data-food-id="${foodId}"]`);
  stars.forEach(star => {
    star.classList.remove('active');
  });
}

// ฟังก์ชัน: แสดงข้อมูลอาหารทั้งหมด
function renderFoods() {
  const foodsList = document.getElementById('foodsList');
  foodsList.innerHTML = '';

  allFoods.forEach(food => {
    const selectedScore = selectedScores[food.id] || 0;

    const foodCard = document.createElement('div');
    foodCard.className = 'food-card';
    foodCard.innerHTML = `
      <div class="food-header">
        <div class="food-emoji">${food.image}</div>
        <h2 class="food-name">${food.name}</h2>
        <p class="food-description">${food.description}</p>
      </div>

      <div class="food-body">
        <div class="rating-info">
          <div class="rating-value">${food.rating || 'ยังไม่มีคะแนน'}</div>
          <div class="rating-count">จากการให้คะแนน ${food.reviewCount} ครั้ง</div>
        </div>

        <div class="stars">
          ${renderStars(food.id, selectedScore)}
        </div>

        <div class="button-group">
          <button class="btn btn-primary" onclick="submitReview(${food.id})">
            ✓ ส่งคะแนน
          </button>
          <button class="btn btn-secondary" onclick="resetScore(${food.id})">
            ↻ ยกเลิก
          </button>
        </div>
      </div>
    `;

    foodsList.appendChild(foodCard);
  });
}
