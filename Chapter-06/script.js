//Question 01
var a = 10;
document.write("Result:<br>The value of a is: " + a + "<br>....................<br><br>");
document.write("The value of ++a is: " + (++a) + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");
document.write("The value of a++ is: " + (a++) + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");
document.write("The value of --a is: " + (--a) + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");
document.write("The value of a-- is: " + (a--) + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");

//Question 02
var a = 2, b = 1;
var result = --a - --b + ++b + b--;
// --a : a = 1
// --a - --b : 1 - 0 = 1
// + ++b : 1 + 1 = 2
// + b-- : 2 + 1 = 3, phir b = 0
document.write("a is " + a + "<br>");
document.write("b is " + b + "<br>");
document.write("result is " + result + "<br><br>");

//Question 03
var userName = prompt("Enter your name");
alert("Hello " + userName + ", welcome!");

//Question 05
var num = Number(prompt("Enter a number", "5")) || 5;
document.write("Table of " + num + "<br>");
document.write(num + "x1=" + (num * 1) + "<br>");
document.write(num + "x2=" + (num * 2) + "<br>");
document.write(num + "x3=" + (num * 3) + "<br>");
document.write(num + "x4=" + (num * 4) + "<br>");
document.write(num + "x5=" + (num * 5) + "<br>");
document.write(num + "x6=" + (num * 6) + "<br>");
document.write(num + "x7=" + (num * 7) + "<br>");
document.write(num + "x8=" + (num * 8) + "<br>");
document.write(num + "x9=" + (num * 9) + "<br>");
document.write(num + "x10=" + (num * 10) + "<br><br>");

//Question 06
var sub1 = prompt("Enter first subject", "English");
var sub2 = prompt("Enter second subject", "Math");
var sub3 = prompt("Enter third subject", "Urdu");
var total = 100;
var m1 = Number(prompt("Marks in " + sub1));
var m2 = Number(prompt("Marks in " + sub2));
var m3 = Number(prompt("Marks in " + sub3));
var obtained = m1 + m2 + m3;

document.write("<table cellpadding='5'>");
document.write("<tr><th>Subject</th><th>Total Marks</th><th>Obtained Marks</th><th>Percentage</th></tr>");
document.write("<tr><td>" + sub1 + "</td><td>" + total + "</td><td>" + m1 + "</td><td>" + m1 + "%</td></tr>");
document.write("<tr><td>" + sub2 + "</td><td>" + total + "</td><td>" + m2 + "</td><td>" + m2 + "%</td></tr>");
document.write("<tr><td>" + sub3 + "</td><td>" + total + "</td><td>" + m3 + "</td><td>" + m3 + "%</td></tr>");
document.write("<tr><th></th><th>300</th><th>" + obtained + "</th><th>" + (obtained / 300 * 100) + "%</th></tr>");
document.write("</table>");