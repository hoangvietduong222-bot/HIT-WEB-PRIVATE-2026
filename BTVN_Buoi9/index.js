const users = [
  {
    id: 1,
    name: "Nguyễn Minh Anh",
    age: 22,
    points: 120,
    referralCode: "VIP2026",
    isActive: true,
  },
  {
    id: 2,
    name: "Trần Hoàng Nam",
    age: "25",
    points: 0,
    referralCode: "",
    isActive: false,
  },
  {
    id: 3,
    name: "Lê Thu Hà",
    age: 19,
    points: 85,
    referralCode: null,
    isActive: true,
  },
  {
    id: 4,
    name: "Phạm Gia Huy",
    age: 28,
    points: 200,
    referralCode: "0",
    isActive: false,
  },
  {
    id: 5,
    name: "Đỗ Phương Linh",
    age: 24,
    points: -15,
    referralCode: undefined,
    isActive: true,
  },
];

// =========================================================
// Câu 1. Xuất danh sách
// =========================================================
console.log("=== CÂU 1a: Danh sách tất cả người dùng ===");
for (let i = 0; i < users.length; i++) {
  console.log(`Tên: ${users[i].name} - Điểm thưởng: ${users[i].points}`);
}

console.log("=== CÂU 1b: Người dùng đang hoạt động (isActive === true) ===");
for (let i = 0; i < users.length; i++) {
  if (users[i].isActive === true) {
    console.log(users[i].name);
  }
}

console.log("=== CÂU 1c: Người dùng có mã giới thiệu hợp lệ (truthy) ===");
for (let i = 0; i < users.length; i++) {
  if (users[i].referralCode) {
    console.log(`${users[i].name} (Mã giới thiệu: "${users[i].referralCode}")`);
  }
}

// =========================================================
// Câu 2. Kiểm tra điều kiện
// =========================================================
console.log("=== CÂU 2a: Người dùng có điểm thưởng âm (points < 0) ===");
for (let i = 0; i < users.length; i++) {
  if (users[i].points < 0) {
    console.log(`Lỗi dữ liệu: ${users[i].name} có điểm thưởng âm (${users[i].points})`);
  }
}

console.log("=== CÂU 2b: Kiểm tra có người dùng nào điểm bằng 0 (points === 0) ===");
let hasZeroPoints = false;
for (let i = 0; i < users.length; i++) {
  if (users[i].points === 0) {
    hasZeroPoints = true;
    break;
  }
}
console.log(
  hasZeroPoints
    ? "Có người dùng có điểm thưởng bằng 0."
    : "Không có người dùng nào có điểm thưởng bằng 0."
);

console.log("=== CÂU 2c: Kiểm tra kiểu dữ liệu của age ===");
for (let i = 0; i < users.length; i++) {
  const isNumberAge = typeof users[i].age === "number";
  console.log(
    `${users[i].name}: age có phải kiểu number? ${isNumberAge} (kiểu hiện tại: ${typeof users[i].age})`
  );
}

// =========================================================
// Câu 3. Tính tổng và thống kê
// =========================================================
console.log("=== CÂU 3a: Tổng điểm thưởng hợp lệ (points > 0) ===");
let totalValidPoints = 0;
for (let i = 0; i < users.length; i++) {
  if (users[i].points > 0) {
    totalValidPoints += users[i].points;
  }
}
console.log(`Tổng điểm thưởng hợp lệ: ${totalValidPoints}`);

console.log("=== CÂU 3b: Tổng quy đổi điểm toàn danh sách (VNĐ) ===");
let totalConvertedMoney = 0;
for (let i = 0; i < users.length; i++) {
  totalConvertedMoney += Number(users[i].points) * 1000;
}
console.log(`Tổng tiền quy đổi: ${totalConvertedMoney} VNĐ`);

console.log("=== CÂU 3c: Thống kê số người dùng điểm dương và không dương ===");
let positiveCount = 0;
let nonPositiveCount = 0;
for (let i = 0; i < users.length; i++) {
  if (users[i].points > 0) {
    positiveCount++;
  } else {
    nonPositiveCount++;
  }
}
console.log(`Số người dùng có điểm dương (> 0): ${positiveCount}`);
console.log(`Số người dùng không có điểm dương (<= 0): ${nonPositiveCount}`);

// =========================================================
// Câu 4. Điều khiển vòng lặp (break / continue)
// =========================================================
console.log("=== CÂU 4a: Bỏ qua người dùng có points <= 0 (continue) ===");
for (let i = 0; i < users.length; i++) {
  if (users[i].points <= 0) {
    continue;
  }
  console.log(users[i].name);
}

console.log("=== CÂU 4b: Dừng khi gặp id === 3 (break) ===");
for (let i = 0; i < users.length; i++) {
  if (users[i].id === 3) {
    break;
  }
  console.log(`${users[i].id} - ${users[i].name}`);
}
