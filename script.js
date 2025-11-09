//const userName = prompt("Enter your name:");
//console.log(userName);
//const number = prompt("Enter a number:");
//console.log(number);



//value = false;
//console.log(typeof value);
//const newValue = String(value);
//console.log(typeof newValue);


//value = "123";
//console.log(typeof value);
//const newValue = Number(value);
//console.log(typeof newValue);


//console.log(2 + 2);
//console.log(10 - 2);
//console.log(2 * 2);
//console.log(10 / 2);
//console.log(10 % 3);
//console.log(2 ** 3);


//console.log (5 > 3);
//console.log (5 < 3);
//console.log(5 >= 3);
//console.log(5 <= 3);


//Homework



// 1️⃣ Якщо змінна більше нуля - виведіть true, менше - false
function checkNumber(num) {
  if (num > 0) {
    console.log(true);
  } else if (num < 0) {
    console.log(false);
  } else {
    console.log("нуль");
  }
}

// Перевірка
checkNumber(1);   // true
checkNumber(0);   // нуль
checkNumber(-3);  // false



// 2️⃣ Якщо змінна = "test" - виведіть true
function checkString(value) {
  if (value === "test") {
    console.log(true);
  } else {
    console.log(false);
  }
}

// Перевірка
checkString("test");   // true
checkString("qwerty"); // false
checkString(true);     // false



// 3️⃣ Якщо змінна більше 10 - відніміть 5, менше - додайте 5
function modifyNumber(num) {
  if (num > 10) {
    console.log(num - 5);
  } else if (num < 10) {
    console.log(num + 5);
  } else {
    console.log(num);
  }
}

// Перевірка
modifyNumber(1);   // 6
modifyNumber(10);  // 10
modifyNumber(13);  // 8



// 4️⃣ Сервіс: отримує число від 1 до 12 — виводить місяць
function getMonth(num) {
  const months = [
    "Січень", "Лютий", "Березень", "Квітень", "Травень", "Червень",
    "Липень", "Серпень", "Вересень", "Жовтень", "Листопад", "Грудень"
  ];

  if (num >= 1 && num <= 12) {
    console.log(months[num - 1]);
  } else {
    console.log("Невірне число місяця!");
  }
}


// num5
function sumDigits(num) {
  if (num >= 100 && num <= 999) {
    const digits = num.toString().split("").map(Number);
    const sum = digits[0] + digits[1] + digits[2];
    console.log(sum);
  } else {
    console.log("Введіть тризначне число");
  }
}