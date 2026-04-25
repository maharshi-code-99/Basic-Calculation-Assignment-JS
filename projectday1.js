// ================= ADDITION PROGRAM =================
let a = 10, b = 5;
console.log("Addition:", a + b);

// ================= SUBTRACTION PROGRAM =================
console.log("Subtraction:", a - b);

// ================= MULTIPLICATION PROGRAM =================
console.log("Multiplication:", a * b);

// ================= DIVISION PROGRAM =================
console.log("Division:", a / b);

// ================= MODULUS PROGRAM =================
let m1 = 10, m2 = 3;
console.log("Modulus:", m1 % m2);

// ================= SQUARE PROGRAM =================
let num1 = 4;
console.log("Square:", num1 * num1);

// ================= CUBE PROGRAM =================
let num2 = 3;
console.log("Cube:", num2 * num2 * num2);

// ================= SIMPLE INTEREST PROGRAM =================
let P = 1000, R = 5, T = 2;
let SI = (P * R * T) / 100;
console.log("Simple Interest:", SI);

// ================= AREA OF CIRCLE PROGRAM =================
let r = 7;
let circleArea = Math.PI * r * r;
console.log("Area of Circle:", circleArea);

// ================= PERIMETER OF RECTANGLE PROGRAM =================
let l = 10, w = 5;
console.log("Perimeter of Rectangle:", 2 * (l + w));

// ================= AREA OF RECTANGLE PROGRAM =================
console.log("Area of Rectangle:", l * w);

// ================= AREA OF TRIANGLE PROGRAM =================
let base = 10, height = 5;
console.log("Area of Triangle:", (base * height) / 2);

// ================= AVERAGE PROGRAM =================
let nums = [10, 20, 30];
let sum = nums.reduce((acc, val) => acc + val, 0);
console.log("Average:", sum / nums.length);

// ================= PERCENTAGE PROGRAM =================
let obtained = 450, total = 500;
console.log("Percentage:", (obtained / total) * 100);

// ================= SPEED CALCULATION PROGRAM =================
let distance = 100, time = 2;
console.log("Speed:", distance / time);

// ================= DISTANCE CALCULATION PROGRAM =================
let speed = 50, t = 2;
console.log("Distance:", speed * t);

// ================= TEMPERATURE CONVERSION PROGRAM =================
// Celsius to Fahrenheit
let c = 25;
let f = (c * 9/5) + 32;
console.log("Celsius to Fahrenheit:", f);

// Fahrenheit to Celsius
let f2 = 77;
let c2 = (f2 - 32) * 5/9;
console.log("Fahrenheit to Celsius:", c2);

// ================= DISCOUNT CALCULATION PROGRAM =================
let price = 1000, discount = 10;
let finalPrice = price - (price * discount / 100);
console.log("Final Price after Discount:", finalPrice);

// ================= PROFIT AND LOSS PROGRAM =================
let cp = 500, sp = 600;
if (sp > cp) {
    console.log("Profit:", sp - cp);
} else if (cp > sp) {
    console.log("Loss:", cp - sp);
} else {
    console.log("No Profit No Loss");
}

// ================= BMI CALCULATION PROGRAM =================
let weight = 70; // kg
let height_m = 1.75; // meters
let bmi = weight / (height_m * height_m);
console.log("BMI:", bmi.toFixed(2));