// 1. Personalized Greeting
// var userName = window.prompt("Enter your name...");
// var userAge = Number(window.prompt("Enter Your Age..."));
// console.log(`Hello ${userName}
// Your Age is: ${userAge}`);

// 2.Currency Converter USD=47.22, EUR=54.35, GBP=61.95
// var eyg = Number(window.prompt("Enter the amount in EGY..."));
// var usd = eyg / 47.22;
// var eur = eyg / 54.35;
// var gbp = eyg / 61.95
// console.log(`$${usd.toFixed(2)} USD, $${eur.toFixed(2)} EUR, $${gbp.toFixed(2)} GBP`);

// 3. Even or Odd Checker
// var nums = Number(window.prompt("Enter a number"));
// if (Number.isNaN(nums) || nums === 0) {
//   console.log("Enter a valid number");
// } else if (nums % 2 === 0) {
//     console.log(`${nums} is an even number`);
// } else if (nums % 2 !== 0) {
//     console.log(`${nums} is an odd number`);
// };

// 4. Time of Day Greeting
// var houre = 20;
// if (0 < houre && houre <= 11) {
//   console.log("Good morning");
// } else if (11 < houre && houre <= 17 ) {
//   console.log("Good afternone");
// } else if (17 < houre  && houre <= 23)  {
//   console.log("Good evening");
// };

// 5. Average Score Calculator
// var score1 = +window.prompt("Enter Score number");
// var score2 = +window.prompt("Enter Score number");
// var score3 = +window.prompt("Enter Score number");
// var avr = (score1 + score2 + score3) / 3
// if (avr <= 50) {
//   console.log(`"Average: ${avr.toFixed(2)}, status: pass"`);
// } else {
//   console.log(`"Average: ${avr.toFixed(2)}, status: fail"`);
// }

// 6. Simple Calculator
// var num1 = Number(window.prompt("Enter a number"));
// var operator = window.prompt("Choose an operation (+, -, *, /)");
// var num2 = Number(window.prompt("Enter a number"));
// var result = 0;
// switch (operator) {
//   case "+":
//     resulte = num1 + num2;
//     console.log(`${num1} + ${num2} = ${resulte}`);
//     break;
//   case "-":
//     resulte = num1 - num2;
//     console.log(`${num1} - ${num2} = ${resulte}`);
//     break;
//   case "*":
//     resulte = num1 * num2;
//     console.log(`${num1} * ${num2} = ${resulte}`);
//     break;
//   case "/":
//     resulte = num1 / num2;
//     console.log(`${num1} / ${num2} = ${resulte}`);
//     break;
// }

// 7. Multiplication Table
// var num = +window.prompt("Enter a number");
// var result = 0;
// for (var i = 1; i <= 10; i++) {
//   result = num * i;
//   console.log(`${num} * ${i} = ${result}`);
// }

// 8. Even Numbers Printer
// for (var i = 1; i <= 10; i++){
//   if (i % 2 === 0) {
//     console.log(i);
//   };
// };

// 9. Factorial Calculator
// var result = 1;
//  for (var i = 1; i <= 5 ; i++){
//   result *= i
// };
// console.log(result)

// 10. Smallest Integer Finder
// var n = 1;
// while (n * n <= 50) {
//   n++
//   console.log(n);
// }

// 11. Value Swapper
// var num1 = +window.prompt("Enter a number");
// var num2 = num1;
// num1 = +window.prompt("Enter a number");
// console.log(`num1: ${num1}  num2: ${num2}`);

// 12. Movie Access Checker
// var age = +window.prompt("Enter Your Age");
// var hasTickets = window.prompt("You Have Tickets OR Not")
// if (age >= 18 || hasTickets === true) {
//   console.log(`Access granted: true`);
// } else {
//   console.log(`Access granted: false`);
// }

// 13. Largest Number Finder
// var num1 = +window.prompt("Enter a number");
// var num2 = +window.prompt("Enter a number");
// var num3 = +window.prompt("Enter a number");
// var bigOne = 0;
// if (num1 > num2 && num1 > num3) {
//   bigOne= num1;
// } else if (num2 > num1 && num2 > num3) {
//   bigOne = num2;
// } else if (num3 > num2 && num3 > num1) {
//   bigOne = num3
// }
// console.log(`The Largest Number is ${bigOne}`);

// 14. Salary Calculator
// var workHoure = +window.prompt("Enter your work hours");
// var hourlyRate = +window.prompt("Enter your hourly rate");
// var regular = 0;
// var overTime = 0;
// var total = 0;
// if (workHoure >= 40) {
//   regular = 40 * hourlyRate
//   overTime = (workHoure - 40) * hourlyRate *  1.5
//   total = regular + overTime
//   console.log(`regular = $${regular}  overtime = $${overTime}  total = $${total}`)
// } else if (workHoure < 40) {
//   regular = workHoure * hourlyRate
//     overTime = 0
//     total = regular + overTime;
//     console.log(
//       `regular = $${regular}  overtime = $${overTime}  total = $${total}`,
//     );
// }

// 15. BMI Calculator
// var weight = +window.prompt("Enter your weight");
// var height = +window.prompt("Enter your height");
// var bmi = Number((weight / (height * height))).toFixed(2);
// if (bmi < 18.5) {
//   console.log(`BMI = ${bmi} - Underweight`)
// }else if (bmi <= 24.9 && bmi >=18.5 ) {
//   console.log(`BMI = ${bmi} - Normalweight`)
// } else if (bmi >= 25 && bmi <= 29.9) {
//   console.log(`BMI = ${bmi} - Overweight`)
// }else if (bmi >= 30) {
//   console.log(`BMI = ${bmi} - Obese`)
// }

// 16. Shopping Cart Total
// var price = +window.prompt("Enter the Price");
// var tax = price * 0.10;
// var discount = 0;
// if (price > 100) {
//   discount = price * 0.05;
//   console.log(`subtotal = ${price} -- tax = ${tax} -- Discount = ${discount} finaltotal = ${price + tax -discount}`)
// } else if (price < 100) {
//   discount = 0;
//   console.log(
//     `subtotal = ${price} -- tax = ${tax} -- Discount = ${discount} finaltotal = ${price + tax - discount}`,
//   );
// }

// 17. ATM Simulator
// var operation = +window.prompt("Enter Operation number 1,2,3");
// var amount = +window.prompt("Enter Your amount");
// var currentBalance = +window.prompt("Enter Your Currentbalance");
// if (operation === 1) {
//   console.log(`currentBalance = $${currentBalance}`);
// } else if (operation === 2) {
//   console.log(`Withdrew $${amount} New balance $${currentBalance - amount}`);
// } else if (operation === 3) {
//   console.log(`Deposited $${amount} New balance $${currentBalance + amount}`);
// }

// 18. FizzBuzz
// for (var i = 1; i <= 100; i++){
//   if (i % 3 === 0 && i % 5 === 0) {
//     console.log("FizzBuzz")
//   } else if (i % 3 === 0) {
//     console.log("Fizz")
//   } else if (i % 5 === 0) {
//     console.log("Buzz")
//   } else console.log(i);
// }

// 19. Star Pattern Printer
// var stars = +window.prompt("Enter a number");
// for (var i = 1; i <= stars; i++){
//   var lines = ""
//   for (var x = 1; x <= i; x++){
//     lines += "*"
//   }
//   console.log(lines)
// }

// 20. Sum of Digits
// var nums = window.prompt("enter number");
// var sum = 0;
// for (let i = 0; i <= nums.length; i++){
//   var d = Number(nums[i])
//   if (!Number.isNaN(d)) {
//       sum+= d
//   }
// }
// console.log(sum)
