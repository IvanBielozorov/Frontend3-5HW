// Task 1
const drink = "Чай";
switch (drink) {
  case "Кава":
    console.log("Ви вибрали випити кави");
    break;
  case "Чай":
    console.log("Ви вибрали випити Чай");
    break;
  case "Сік":
    console.log("Ви вибрали випити Сік");
    break;
  default:
    console.log("В нашому меню такого напою немає");
}
// Task 2
const day = prompt("Введіть день тиждня").toLowerCase();
switch (day) {
  case "понеділок":
  case "вівторок":
  case "середа":
  case "четвер":
  case "п'ятниця":
    console.log("Це робочий день");
    break;
  case "субота":
  case "неділя":
    console.log("Це вихідний день");
    break;
  default:
    console.log("Неправильне введене значення");
}
// Task 3
const monthNumber = "3";
switch (monthNumber) {
  case "1":
  case "2":
  case "12":
    console.log("Це зима");
    break;
  case "3":
  case "4":
  case "5":
    console.log("Це весна");
    break;
  case "6":
  case "7":
  case "8":
    console.log("Це літо");
    break;
  case "9":
  case "10":
  case "11":
    console.log("Це осінь");
    break;
  default:
    console.log("Такого місяця не існує");
}
// Task 4
const colour = "червоний";
switch (colour) {
  case "червоний":
    console.log("стоп");
    break;
  case "зелений":
    console.log("йти");
    break;
  case "жовтий":
    console.log("чекати");
    break;
  default:
    console.log("Неправильно вибраний колір");
}
// Task 5
const numOne = Number(prompt("Enter your first number:"));
const numTwo = Number(prompt("Enter your second number:"));
const operator = prompt(
  "What you would like to do with this numbers: Enter '+' to add , '-' to subtract, '*' to multiply, '/' to divide, '**' raise to a power, '%' for MOD"
);
let total;
switch (operator) {
  case "+":
    total = numOne + numTwo;
    console.log("Total:", total);
    break;
  case "-":
    total = numOne - numTwo;
    console.log("Total:", total);
    break;
  case "*":
    total = numOne * numTwo;
    console.log("Total:", total);
    break;
  case "/":
    if (numTwo === 0) {
      console.log("На 0 ділити не можна");
      break;
    }
    total = numOne / numTwo;
    console.log("Total:", total);
    break;
  case "**":
    total = numOne ** numTwo;
    console.log("Total:", total);
    break;
  case "%":
    total = numOne % numTwo;
    console.log("Total:", total);
    break;
  default:
    console.log("Невірний вибір оператора");
}
