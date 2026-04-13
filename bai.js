function kiemTraChanLe1(n) {
    if (n % 2 === 0) {
        return "Chẵn";
    } else {
        return "Lẻ";
    }
}
console.log("Cách 1:", kiemTraChanLe1(n));
// Cach 2
const kiemTraChanLe2 = function(n) {
    return (n % 2 === 0) ? "Chẵn" : "Lẻ";
}
console.log("Cách 2:", kiemTraChanLe2(n));
// Cach 3
const kiemTraChanLe3 = (n) => (n % 2 === 0 ? "Chẵn" : "Lẻ");

console.log("Cách 3:", kiemTraChanLe3(n));
// bai2
function laSoNguyenTo1(n) {
    if (n < 2) return false;
    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) return false;
    }
    return true;
}
console.log("Cách 1:", laSoNguyenTo1(n));
// Cach 2
const laSoNguyenTo2 = function(n) {
    if (n < 2) return false;
    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) return false;
    }
    return true;
}
console.log("Cách 2:", laSoNguyenTo2(n));
// Cach 3
const laSoNguyenTo3 = (n) => {
    if (n < 2) return false;
    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) return false;
    }
    return true;
}
console.log("Cách 3:", laSoNguyenTo3(n));
// Vong lap
console.log("Các số nguyên tố từ 1 đến", n, ":");
for (let i = 1; i <= n; i++) {
    if (laSoNguyenTo1(i)) {
        console.log(i);
    }
}
// tong chia 3 va 5
let tong = 0;

for (let i = 1; i <= n; i++) {
    if (i % 3 === 0 || i % 5 === 0) {
        tong += i;
    }
}

console.log("Tổng các số chia hết cho 3 hoặc 5:", tong);