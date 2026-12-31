// Student details
var studentName = prompt("Enter student name");
var studentClass = prompt("Enter class");
var rollNumber = prompt("Enter roll number");
var totalSubjects = 3;

// Marks (each out of 100)
var english = Number(prompt("English marks out of 100"));
var math = Number(prompt("Math marks out of 100"));
var urdu = Number(prompt("Urdu marks out of 100"));

// Calculation
var maxMarks = totalSubjects * 100;
var obtained = english + math + urdu;
var percentage = obtained / maxMarks * 100;

var result = "Fail";
if (percentage >= 33) {
  result = "Pass";
}

// Report card
document.write("<h1>Student Report Card</h1>");
document.write("Student Name: " + studentName + "<br>");
document.write("Class: " + studentClass + "<br>");
document.write("Roll Number: " + rollNumber + "<br>");
document.write("Total Subjects: " + totalSubjects + "<br><br>");
document.write("English: " + english + "<br>");
document.write("Math: " + math + "<br>");
document.write("Urdu: " + urdu + "<br><br>");
document.write("Total Marks Obtained: " + obtained + "<br>");
document.write("Maximum Total Marks: " + maxMarks + "<br>");
document.write("Percentage: " + percentage + "%<br>");
document.write("<h2>Result: " + result + "</h2>");