// 1- Ask user for their name and age, then display a personalized message using console.log()

var name = window.prompt("Enter your name")
var age = window.prompt("Enter your age")

console.log("Hello " + name + " ! You are " + age + " years old");

// 2- Currency converter: get amount in EGP, convert to USD, EUR, GBP. USD=47.22, EUR=54.35, GBP=61.95

var amount = window.prompt("Enter amount of EGP pound")

var inUSD = amount * 0.019
var inEUR = amount * 0.017
var inGBP = amount * 0.014

console.log( amount + " EGP = $" + inUSD + "= €" + inEUR + "= £" + inGBP );

// 3- Get a number from user, check if it's even or odd, display result


var number = window.prompt("Enter a number")

if (number%2 == 0) {
    console.log("The number " + number + " is even");
    
} else {
    console.log("The number " + number + " is odd");
}



// 4- Time of Day Greeting

var anHour = window.prompt("Enter an hour");

if (anHour >= 0 && anHour <= 23 ) {
    if (anHour <= 11) {
        console.log("Good Morning !");
        
    } else if (anHour > 11 && anHour <= 17) {
        console.log("Good Afternoon !");
        
        
    } else {
        console.log("Good evening !");
        
    }

}

// 5- Average Score Calculator

var subject1 = window.prompt("Enter your score for 1st subject")
var subject2 = window.prompt("Enter your score for 2nd subject")
var subject3 = window.prompt("Enter your score for 3rd subject")
var sum = Number(subject1) + Number(subject2) + Number (subject3)
var average = sum/3

if (average >= 50) {
    console.log("Average : " + average + ", Status: Pass");
    
   
} else {
    console.log("Average : " + average + ", Status: Fail");
}


// 6- Simple Calculator
var num1 = Number(window.prompt("Enter your 1st number"))
var num2 = Number(window.prompt("Enter your 2nd number"))
var operator = window.prompt("Enter an operator (+, -, *, /)")

var result;

switch (operator) {
  case "+":
    result = num1 + num2;
    break;
  case "-":
    result = num1 - num2;
    break;
  case "*":
    result = num1 * num2;
    break;
  case "/":
    if (num2 === 0) {
      result = "Error: division by zero";
    } else {
      result = num1 / num2;
    }
    break;
  default:
    result = "Invalid operator";
}

if (typeof result === "number") {
  console.log(`${num1} ${operator} ${num2} = ${result}`);
} else {
  console.log(result);
}



// 7. Multiplication Table

var num = Number(window.prompt("Enter a number"))
var operation
for(var i = 1 ; i <= 10 ; i++){

     operation = num * i
     console.log(num + " * " + i  +" = " + operation)
}


// 8. Even Numbers Printer

for(var i = 1 ; i <= 10 ; i++){

    if (i%2==0) {
     console.log(i)   
    }
     
}

// 9. Factorial Calculator

var num9 = Number(window.prompt("Enter a number to get its factorial"))
var factorial = 1;
for(var i = num9 ; i >= 1 ; i--){

    factorial *= i
     
}
console.log(factorial);


// 10- Smallest Integer Finder

var n = 1 
while (n * n <= 50) {
    n++
}
console.log(n);

// 11- Value Swapper

var n1 = Number(window.prompt("Enter the 1st number"));
var n2 = Number(window.prompt("Enter the 2nd number"));

n1 = n1 + n2;
n2 = n1 - n2;
n1 = n1 - n2;

console.log("After Swapping: 1st number= " + n1 + " 2nd number = " + n2 );


// 12- Movie Access Checker

var yourAge = Number(window.prompt("Enter your age"));
var hasTicket = Boolean(window.prompt("Do you have a ticket? (yes/no)") === "yes");

if (age >= 18 || hasTicket) {
  console.log("Access granted: true");
} else {
  console.log("Access granted: false");
}


// 13- Largest Number Finder

var a = Number(window.prompt("Enter first number"));
var b = Number(window.prompt("Enter second number"));
var c = Number(window.prompt("Enter third number"));

if (a >= b) {
    if (a >= c) {
    console.log("Largest number is: " + a);
    } else {
    console.log("Largest number is: " + c);
    }
} else {
    if (b >= c) {
    console.log("Largest number is: " + b);
    } else {
    console.log("Largest number is: " + c);
    }
} 

// 14- Salary Calculator

var hours = Number(window.prompt("Enter worked hours"));
var rate = Number(window.prompt("Enter hourly rate"));

var regular
var overtime

if (hours > 40) {
  regular = 40 * rate;
  overtime = (hours - 40) * rate * 1.5;
} else {
  regular = hours * rate;
  overtime = 0;
}

var total = regular + overtime;

console.log("Regular: " + regular + ", Overtime: " + overtime + ", Total: " + total);


// 15- BMI Calculator
var weight = Number(window.prompt("Enter your weight (kg)"));
var height = Number(window.prompt("Enter your height (m)"));

var bmi = weight / (height * height);
var category;

if (bmi < 18.5) {
  category = "Underweight";
} else if (bmi < 25) {
  category = "Normal weight";
} else if (bmi < 30) {
  category = "Overweight";
} else {
  category = "Obese";
}

console.log("BMI: " + bmi +  " - " + category);


// 16- Shopping Cart Total
var cartAmount = Number(window.prompt("Enter purchase amount"));

var taxes = cartAmount * 0.1;
var discount

if (cartAmount > 100) {
  discount = cartAmount * 0.05;
}

var final = cartAmount + taxes - discount;

console.log("Subtotal: " + cartAmount + ", Tax: " + taxes + ", Discount: " + discount + ", Final: " + final);


// 17- ATM Simulator
var oper = Number(window.prompt("Choose operation (1: Balance, 2: Withdraw, 3: Deposit)"));
var currentBalance = Number(window.prompt("Enter your current balance"));
var amount

switch (oper) {
    case 1:
    console.log("Your balance is: " + currentBalance);
    break;
    case 2:
    amount = Number(window.prompt("Enter amount to withdraw"));
        if (amount > currentBalance) {
            console.log("insufficient balance");
        } else {
        currentBalance -= amount;
        console.log("Withdrew: " + amount + " and the new balance: " + currentBalance);
        }
    break;
    case 3:
    amount = Number(window.prompt("Enter amount to deposit"));
    currentBalance += amount;
    console.log("Deposited amount: " + amount + " and the new balance: " + currentBalance);
    break;
  default:
    console.log("Invalid operation");
}


// 18- FizzBuzz

for (var i = 1; i <= 100; i++) {
  if (i % 3 === 0 && i % 5 === 0) {
    console.log("FizzBuzz");
  } else if (i % 3 === 0) {
    console.log("Fizz");
  } else if (i % 5 === 0) {
    console.log("Buzz");
  } else {
    console.log(i);
  }
}

// 19- Star Pattern Printer
var rows = Number(window.prompt("Enter number of rows"));

for (var i = 1; i <= rows; i++) {
    var line = "";
    for (var j = 1; j <= i; j++) {
        line += "*";
    }
    console.log(line);
}


// 20- Sum of Digits 

var number20 = window.prompt("Enter a number");
var sumOfNums = 0

for (var i = 0; i < number20.length; i++) {
  sumOfNums += Number(number20[i]);
}

console.log("Sum of digits: " + sumOfNums);


