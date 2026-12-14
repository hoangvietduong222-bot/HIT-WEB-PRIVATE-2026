const products = [
  {
    id: 1,
    name: "Bàn phím cơ",
    price: 1200000,
    stock: 15,
    discountCode: "SALE10",
    isFeatured: true,
  },
  {
    id: 2,
    name: "Chuột không dây",
    price: 450000,
    stock: 0,
    discountCode: "",
    isFeatured: false,
  },
  {
    id: 3,
    name: "Tai nghe chụp tai",
    price: "850000",
    stock: 8,
    discountCode: null,
    isFeatured: true,
  },
  {
    id: 4,
    name: "Lót chuột cỡ lớn",
    price: 150000,
    stock: 25,
    discountCode: "0",
    isFeatured: false,
  },
  {
    id: 5,
    name: "Giá đỡ laptop",
    price: 320000,
    stock: -2,
    discountCode: undefined,
    isFeatured: false,
  },
];

// =========================================================
// Câu 1: Xuất danh sách
// =========================================================
console.log("=== CÂU 1a: Danh sách tất cả sản phẩm ===");
for (let i = 0; i < products.length; i++) {
  console.log(`Tên: ${products[i].name} - Giá: ${products[i].price}`);
}

console.log("=== CÂU 1b: Sản phẩm nổi bật (isFeatured === true) ===");
for (let i = 0; i < products.length; i++) {
  if (products[i].isFeatured === true) {
    console.log(products[i].name);
  }
}

console.log("=== CÂU 1c: Sản phẩm có mã giảm giá hợp lệ (truthy) ===");
for (let i = 0; i < products.length; i++) {
  if (products[i].discountCode) {
    console.log(
      `${products[i].name} (Mã giảm giá: "${products[i].discountCode}")`
    );
  }
}

// =========================================================
// Câu 2: Kiểm tra điều kiện
// =========================================================
console.log("=== CÂU 2a: Sản phẩm có tồn kho âm (stock < 0) ===");
for (let i = 0; i < products.length; i++) {
  if (products[i].stock < 0) {
    console.log(
      `Lỗi dữ liệu: ${products[i].name} có tồn kho âm (${products[i].stock})`
    );
  }
}

console.log("=== CÂU 2b: Kiểm tra có sản phẩm nào hết hàng (stock === 0) ===");
let hasOutOfStock = false;
for (let i = 0; i < products.length; i++) {
  if (products[i].stock === 0) {
    hasOutOfStock = true;
    break;
  }
}
console.log(
  hasOutOfStock
    ? "Có sản phẩm hết hàng trong danh sách."
    : "Không có sản phẩm nào hết hàng."
);

console.log("=== CÂU 2c: Kiểm tra kiểu dữ liệu của price ===");
for (let i = 0; i < products.length; i++) {
  const isNumberPrice = typeof products[i].price === "number";
  console.log(
    `${products[i].name}: price có phải kiểu number? ${isNumberPrice} (kiểu hiện tại: ${typeof products[i].price})`
  );
}

// =========================================================
// Câu 3: Tính tổng và thống kê
// =========================================================
console.log("=== CÂU 3a: Tổng số lượng tồn kho hợp lệ (stock > 0) ===");
let totalValidStock = 0;
for (let i = 0; i < products.length; i++) {
  if (products[i].stock > 0) {
    totalValidStock += products[i].stock;
  }
}
console.log(`Tổng tồn kho hợp lệ: ${totalValidStock}`);

console.log("=== CÂU 3b: Tổng giá trị hàng tồn kho toàn danh sách ===");
let totalInventoryValue = 0;
for (let i = 0; i < products.length; i++) {
  totalInventoryValue += Number(products[i].price) * products[i].stock;
}
console.log(`Tổng giá trị hàng tồn kho: ${totalInventoryValue} VNĐ`);

console.log("=== CÂU 3c: Thống kê sản phẩm còn hàng và không còn hàng ===");
let inStockCount = 0;
let outOfStockCount = 0;
for (let i = 0; i < products.length; i++) {
  if (products[i].stock > 0) {
    inStockCount++;
  } else {
    outOfStockCount++;
  }
}
console.log(`Số sản phẩm còn hàng (> 0): ${inStockCount}`);
console.log(`Số sản phẩm không còn hàng (<= 0): ${outOfStockCount}`);

// =========================================================
// Câu 4: Điều khiển vòng lặp (break / continue)
// =========================================================
console.log("=== CÂU 4a: Bỏ qua sản phẩm có stock <= 0 (continue) ===");
for (let i = 0; i < products.length; i++) {
  if (products[i].stock <= 0) {
    continue;
  }
  console.log(products[i].name);
}

console.log("=== CÂU 4b: Dừng khi gặp id === 3 (break) ===");
for (let i = 0; i < products.length; i++) {
  if (products[i].id === 3) {
    break;
  }
  console.log(`${products[i].id} - ${products[i].name}`);
}
