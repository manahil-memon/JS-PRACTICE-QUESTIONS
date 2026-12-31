//Question 01
var city = prompt("Enter your city");
if (city === "Karachi") {
  alert("Welcome to city of lights");
}

//Question 02
var gender = prompt("Enter gender (male/female)");
if (gender === "male") {
  alert("Good Morning Sir");
} else if (gender === "female") {
  alert("Good Morning Ma'am");
}

//Question 03
var signal = prompt("Signal color (red/yellow/green)");
if (signal === "red") {
  alert("Must Stop");
} else if (signal === "yellow") {
  alert("Ready to move");
} else if (signal === "green") {
  alert("Move now");
}

//Question 04
var fuel = Number(prompt("Remaining fuel in litres"));
if (fuel < 0.25) {
  alert("Please refill the fuel in your car");
}

//Question 05
// a: alert aayega
var a = 4;
if (++a === 5) {
  alert("given condition for variable a is true");
}
// b: alert nahi aayega
var b = 82;
if (b++ === 83) {
  alert("given condition for variable b is true");
}
// c: sirf condition 2 aur 4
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
// d: alert aayega
var materialCost = 20000;
var laborCost = 2000;
var totalCost = materialCost + laborCost;
if (totalCost === laborCost + materialCost) {
  alert("The cost equals");
}
// e: sirf "True"
if (true) {
  alert("True");
}
if (false) {
  alert("False");
}
// f: alert aayega
if ("car" < "cat") {
  alert("car is smaller than cat");
}

//Question 06
var s1 = Number(prompt("Marks in subject 1"));
var s2 = Number(prompt("Marks in subject 2"));
var s3 = Number(prompt("Marks in subject 3"));
var total = Number(prompt("Total marks", "300"));
var obtained = s1 + s2 + s3;
var per = obtained / total * 100;
var grade, remarks;
if (per >= 80) {
  grade = "A-one";
  remarks = "Excellent";
} else if (per >= 70) {
  grade = "A";
  remarks = "Good";
} else if (per >= 60) {
  grade = "B";
  remarks = "You need to improve";
} else {
  grade = "Fail";
  remarks = "Sorry";
}
document.write("<h1>Marks Sheet</h1>");
document.write("Total marks : " + total + "<br>");
document.write("Marks obtained : " + obtained + "<br>");
document.write("Percentage : " + per + "%<br>");
document.write("Grade : " + grade + "<br>");
document.write("Remarks : " + remarks);

//Question 07
var secret = 7;
var guess = Number(prompt("Guess a number (1 to 10)"));
if (guess === secret) {
  alert("Bingo! Correct answer");
} else if (guess + 1 === secret) {
  alert("Close enough to the correct answer");
}

//Question 08
var num = Number(prompt("Enter a number to check divisibility by 3"));
if (num % 3 === 0) {
  alert(num + " is divisible by 3");
}

//Question 09
var n = Number(prompt("Enter a number to check even or odd"));
if (n % 2 === 0) {
  alert(n + " is even");
} else {
  alert(n + " is odd");
}

//Question 10
var t = Number(prompt("Enter temperature"));
if (t > 40) {
  alert("It is too hot outside.");
} else if (t > 30) {
  alert("The Weather today is Normal.");
} else if (t > 20) {
  alert("Today's Weather is cool.");
} else if (t > 10) {
  alert("OMG! Today's weather is so Cool.");
}

//Question 11
var first = Number(prompt("First number"));
var second = Number(prompt("Second number"));
var op = prompt("Operation (+, -, *, /, %)");
if (op === "+") {
  alert(first + second);
}
if (op === "-") {
  alert(first - second);
}
if (op === "*") {
  alert(first * second);
}
if (op === "/") {
  alert(first / second);
}
if (op === "%") {
  alert(first % second);
}