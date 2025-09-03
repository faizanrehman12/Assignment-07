var city = prompt("Enter your city name");

if (city === "karachi") {
    document.write("Welcome to city of lights" + "<br><br>");
} else {
    document.write("Enter the valid city" + "<br><br>");
}

var gender = prompt("Enter your gender");

if (gender === "male") {
    document.write("Good Morning Sir." + "<br><br>");
} else if (gender === "Female") {
    document.write("Good Morning Ma'am." + "<br><br>");
}

var color = prompt("Enter traffic signal color");

if (color === "Red") {
    document.write("Must Stop" + "<br><br>");
}
else if (color === "Yellow") {
    document.write("Ready to move" + "<br><br>");
}
else if (color === "Green") {
    document.write("Move now" + "<br><br>");
}

var current_fuel = +prompt("input remaining fuel in car (in litres)");

if (current_fuel < 0.25) {
    document.write("Please refill the fuel in your car" + "<br><br>");
}

var a = 4;
if (++a === 5) {
    alert("given condition for variable a is true");
}

var b = 82;
if (b++ === 83) {
    alert("given condition for variable b is true");
}
var c = 12;
if (c++ === 13) {
    alert("condition 1 is true");
}
if (c === 13) {
    alert("condition 2 is true");
}
if (++c < 14) {
    alert("condition 3 is true");
}
if (c === 14) {
    alert("condition 4 is true");
}
var materialCost = 20000;
var laborCost = 2000;
var totalCost = materialCost + laborCost;
if (totalCost === laborCost + materialCost) {
    alert("The cost equals");
}
if (true) {
    alert("True");
}
if (false) {
    alert("False");
}

if ("car" < "cat") {
    alert("car is smaller than cat");
}

var sub1 = +prompt("Enter marks for Subject 1: ");
var sub2 = +prompt("Enter marks for Subject 2: ");
var sub3 = +prompt("Enter marks for Subject 3: ");
var totalMarks = +prompt("Enter total marks: ");

var obtainedMarks = sub1 + sub2 + sub3;
var percentage = (obtainedMarks / totalMarks) * 100;

var grade, remarks;

if (percentage >= 80) {
    grade = "A+";
    remarks = "Excellent";
}
else if (percentage >= 70) {
    grade = "A";
    remarks = "Very Good";
}
else if (percentage >= 60) {
    grade = "B";
    remarks = "Good";
}
else if (percentage >= 50) {
    grade = "C";
    remarks = "Fair";
}
else if (percentage >= 40) {
    grade = "D";
    remarks = "Pass";
}
else {
    grade = "F";
    remarks = "Fail";
}

document.write("----- Result -----" + "<br><br>");
document.write("Total Marks     : " + totalMarks + "<br><br>");
document.write("Marks Obtained  : " + obtainedMarks + "<br><br>");
document.write("Percentage      : " + percentage.toFixed(2) + "%" + "<br><br>");
document.write("Grade           : " + grade + "<br><br>");
document.write("Remarks         : " + remarks + "<br><br>");


var secretNumber = 7;

var guess = +prompt("Guess the secret number (1 to 10):");


if (guess === secretNumber) {
    document.write("Bingo! Correct answer" + "<br><br>");
}

else if (guess + 1 === secretNumber) {
    document.write("Close enough to the correct answer " + "<br><br>");
}

var num = +prompt("Enter a number:");

if (num % 3 === 0) {
    document.write(num + " is divisible by 3 " + "<br><br>");
}
else {
    document.write(num + " is not divisible by 3 " + "<br><br>");
}

var num = +prompt("Enter your number");

if (num % 2 === 0) {
    document.write(num + " is an even number" + "<br><br>");
}
else {
    document.write(num + " is an odd number" + "<br><br>");
}

var T = +prompt("Enter whether temperature of your city");

if (T > 40) {
    document.write("It is too hot outside." + "<br><br>");
}
else if (T > 30) {
    document.write("The Weather today is Normal." + "<br><br>");
}
else if (T > 20) {
    document.write("Today’s Weather is cool." + "<br><br>");
}
else if (T > 10) {
    document.write("OMG! Today’s weather is so Cool." + "<br><br>");
}

var num1 = +prompt("Type Number 1");
var num2 = +prompt("Type Number 2");

var opt = prompt("Type your Operator", " '+' '-' '*' '/' '%'");

if (opt === "+") {
    document.write(num1 + num2);
}
else if (opt === "-") {
    document.write(num1 - num2);
}
else if (opt === "*") {
    document.write(num1 * num2)
}
else if (opt === "/") {
    document.write(num1 / num2);
}
else if (opt === "%") {
    document.write(num1 % num2);
}
else {
    document.write("Type a valid operator!");
}

