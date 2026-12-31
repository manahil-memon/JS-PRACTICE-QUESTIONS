//Question 01
var studentNames = [];
//Question 02
var students = new Array();
//Question 03
var fruits = ["Apple", "Mango", "Banana"];
//Question 04
var numbers = [10, 20, 30];
//Question 05
var answers = [true, false, true];
//Question 06
var mixed = ["Ali", 15, true];

//Question 07
var q = ["SSC", "HSC", "BCS", "BS", "BCOM", "MS", "M. Phil.", "PhD"];
document.write("Qualifications:<br>");
document.write("1) " + q[0] + "<br>2) " + q[1] + "<br>3) " + q[2] + "<br>4) " + q[3] + "<br>");
document.write("5) " + q[4] + "<br>6) " + q[5] + "<br>7) " + q[6] + "<br>8) " + q[7] + "<br><br>");

//Question 08
var names = ["Michael", "John", "Tony"];
var marks = [320, 230, 480];
document.write("Score of " + names[0] + " is " + marks[0] + ". Percentage: " + (marks[0] / 500 * 100) + "%<br>");
document.write("Score of " + names[1] + " is " + marks[1] + ". Percentage: " + (marks[1] / 500 * 100) + "%<br>");
document.write("Score of " + names[2] + " is " + marks[2] + ". Percentage: " + (marks[2] / 500 * 100) + "%<br><br>");

//Question 09
var colors = ["Red", "Green", "Blue"];
document.write(colors + "<br>");
colors.unshift(prompt("Color to add at the beginning"));
document.write(colors + "<br>");
colors.push(prompt("Color to add at the end"));
document.write(colors + "<br>");
colors.unshift("Pink", "Black");
document.write(colors + "<br>");
colors.shift();
document.write(colors + "<br>");
colors.pop();
document.write(colors + "<br>");
var addAt = Number(prompt("At which index to add a color?"));
var newColor = prompt("Color name");
colors.splice(addAt, 0, newColor);
document.write(colors + "<br>");
var delAt = Number(prompt("From which index to delete?"));
var howMany = Number(prompt("How many colors to delete?"));
colors.splice(delAt, howMany);
document.write(colors + "<br><br>");

//Question 10
var scores = [320, 230, 480, 120];
document.write("Scores of Students : " + scores + "<br>");
scores.sort();
document.write("Ordered Scores of Students : " + scores + "<br><br>");

//Question 11
var cities = ["Karachi", "Lahore", "Islamabad", "Quetta", "Peshawar"];
var selectedCities = cities.slice(2, 5);
document.write("Cities list:<br>" + cities + "<br><br>");
document.write("Selected cities list:<br>" + selectedCities + "<br><br>");

//Question 12
var arr = ["This", "is", "my", "cat"];
document.write("Array:<br>" + arr + "<br><br>String:<br>" + arr.join(" ") + "<br><br>");

//Question 13 (FIFO)
var devices = [];
devices.push("keyboard");
devices.push("mouse");
devices.push("printer");
devices.push("monitor");
document.write("Devices:<br>" + devices + "<br><br>");
document.write("Out:<br>" + devices.shift() + "<br>");
document.write("Out:<br>" + devices.shift() + "<br>");
document.write("Out:<br>" + devices.shift() + "<br>");
document.write("Out:<br>" + devices.shift() + "<br><br>");

//Question 14 (LIFO)
var items = [];
items.push("keyboard");
items.push("mouse");
items.push("printer");
items.push("monitor");
document.write("Devices:<br>" + items + "<br><br>");
document.write("Out:<br>" + items.pop() + "<br>");
document.write("Out:<br>" + items.pop() + "<br>");
document.write("Out:<br>" + items.pop() + "<br>");
document.write("Out:<br>" + items.pop() + "<br><br>");

//Question 15
var phones = ["Apple", "Samsung", "Motorola", "Nokia", "Sony", "Haier"];
document.write("<select>");
document.write("<option>" + phones[0] + "</option><option>" + phones[1] + "</option><option>" + phones[2] + "</option>");
document.write("<option>" + phones[3] + "</option><option>" + phones[4] + "</option><option>" + phones[5] + "</option>");
document.write("</select>");