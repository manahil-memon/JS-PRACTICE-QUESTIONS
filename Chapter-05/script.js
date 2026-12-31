//Question 01
var num1 = 3, num2 = 5;
var sum = num1 + num2;
document.write("Sum of " + num1 + " and " + num2 + " is " + sum + "<br>");

//Question 02
document.write("Subtraction of " + num1 + " and " + num2 + " is " + (num1 - num2) + "<br>");
document.write("Multiplication of " + num1 + " and " + num2 + " is " + (num1 * num2) + "<br>");
document.write("Division of " + num1 + " and " + num2 + " is " + (num1 / num2) + "<br>");
document.write("Modulus of " + num1 + " and " + num2 + " is " + (num1 % num2) + "<br><br>");

//Question 03
var value;
document.write("Value after variable declaration is " + value + "<br>");
value = 5;
document.write("Initial value: " + value + "<br>");
value++;
document.write("Value after increment is: " + value + "<br>");
value = value + 7;
document.write("Value after addition is: " + value + "<br>");
value--;
document.write("Value after decrement is: " + value + "<br>");
document.write("The remainder is: " + (value % 3) + "<br><br>");

//Question 04
var ticketPrice = 600;
document.write("Total cost to buy 5 tickets to a movie is " + (ticketPrice * 5) + "PKR<br><br>");

//Question 05
var table = 4;
document.write("Table of " + table + "<br>");
document.write(table + "x1=" + (table * 1) + "<br>");
document.write(table + "x2=" + (table * 2) + "<br>");
document.write(table + "x3=" + (table * 3) + "<br>");
document.write(table + "x4=" + (table * 4) + "<br>");
document.write(table + "x5=" + (table * 5) + "<br>");
document.write(table + "x6=" + (table * 6) + "<br>");
document.write(table + "x7=" + (table * 7) + "<br>");
document.write(table + "x8=" + (table * 8) + "<br>");
document.write(table + "x9=" + (table * 9) + "<br>");
document.write(table + "x10=" + (table * 10) + "<br><br>");

//Question 06
var celsius = 25;
document.write(celsius + "°C is " + (celsius * 9 / 5 + 32) + "°F<br>");
var fahrenheit = 70;
document.write(fahrenheit + "°F is " + ((fahrenheit - 32) * 5 / 9) + "°C<br>");

//Question 07
var price1 = 650, price2 = 100, qty1 = 3, qty2 = 7, shipping = 100;
var total = price1 * qty1 + price2 * qty2 + shipping;
document.write("<h1>Shopping Cart</h1>");
document.write("Price of item 1 is " + price1 + "<br>");
document.write("Quantity of item 1 is " + qty1 + "<br>");
document.write("Price of item 2 is " + price2 + "<br>");
document.write("Quantity of item 2 is " + qty2 + "<br>");
document.write("Shipping Charges " + shipping + "<br><br>");
document.write("Total cost of your order is " + total);

//Question 08
var totalMarks = 980, obtained = 804;
document.write("<h1>Marks Sheet</h1>");
document.write("Total marks: " + totalMarks + "<br>");
document.write("Marks obtained: " + obtained + "<br>");
document.write("Percentage: " + (obtained / totalMarks * 100) + "%");

//Question 09
var pkr = 10 * 104.80 + 25 * 28;
document.write("<h1>Currency in PKR</h1>");
document.write("Total Currency in PKR: " + pkr + "<br><br>");

//Question 10
var number = 5;
var result = ((number + 5) * 10) / 2;
document.write("Result: " + result);

//Question 11
var currentYear = 2027, yearOfBirth = 2011;
var age = currentYear - yearOfBirth;
document.write("<h1>Age Calculator</h1>");
document.write("Current Year: " + currentYear + "<br>");
document.write("Birth Year: " + yearOfBirth + "<br>");
document.write("They are either " + (age - 1) + " or " + age + " years old");

//Question 12
var radius = 20;
document.write("<h1>The Geometrizer</h1>");
document.write("Radius of a circle: " + radius + "<br>");
document.write("The circumference is: " + (2 * 3.142 * radius) + "<br>");
document.write("The area is: " + (3.142 * radius * radius));

//Question 13
var snack = "chocolate chip", myAge = 15, maxAge = 65, perDay = 3;
var need = (maxAge - myAge) * 365 * perDay;
document.write("<h1>The Lifetime Supply Calculator</h1>");
document.write("Favourite Snack: " + snack + "<br>");
document.write("Current age: " + myAge + "<br>");
document.write("Estimated Maximum Age: " + maxAge + "<br>");
document.write("Amount of snacks per day: " + perDay + "<br>");
document.write("You will need " + need + " " + snack + " to last you until the ripe old age of " + maxAge);