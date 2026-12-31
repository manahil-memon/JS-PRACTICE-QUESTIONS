//Question 01
var ch = prompt("Enter a character");
var code = ch.charCodeAt(0);
if (code >= 48 && code <= 57) {
  alert("It is a number");
} else if (code >= 65 && code <= 90) {
  alert("It is an uppercase letter");
} else if (code >= 97 && code <= 122) {
  alert("It is a lowercase letter");
}

//Question 02
var x = Number(prompt("First integer"));
var y = Number(prompt("Second integer"));
if (x > y) {
  alert(x + " is larger");
} else if (y > x) {
  alert(y + " is larger");
} else {
  alert("Both integers are equal");
}

//Question 03
var num = Number(prompt("Enter a number"));
if (num > 0) {
  alert("Positive");
} else if (num < 0) {
  alert("Negative");
} else {
  alert("Zero");
}

//Question 04
var letter = prompt("Enter one letter").toLowerCase();
if (letter === "a" || letter === "e" || letter === "i" || letter === "o" || letter === "u") {
  alert(true);
} else {
  alert(false);
}

//Question 05
var correctPassword = "manahil123";
var password = prompt("Enter your password");
if (!password) {
  alert("Please enter your password");
} else if (password === correctPassword) {
  alert("Correct! The password you entered matches the original password");
} else {
  alert("Incorrect password");
}

//Question 06
var greeting;
var hour = 13;
if (hour < 18) {
  greeting = "Good day";
} else {
  greeting = "Good evening";
}
alert(greeting);

//Question 07
var time = Number(prompt("Enter time in 24 hour format, e.g. 1900"));
if (time >= 0 && time < 1200) {
  alert("Good morning!");
} else if (time >= 1200 && time < 1700) {
  alert("Good afternoon!");
} else if (time >= 1700 && time < 2100) {
  alert("Good evening!");
} else if (time >= 2100 && time <= 2359) {
  alert("Good night!");
}