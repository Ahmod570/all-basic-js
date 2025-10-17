1. Write a program to add two numbers.

var number1 = 10 ;
var number2 = 20 ;
var  mutNmber = number1 + number2 ;
console.log("Number is", mutNmber);

2.Check if a number is even or odd.

var numberIs = 101;
if (numberIs % 2 > 0)
{
    console.log("that is odd ", numberIs);
}
else{
    console.log("that is even " , numberIs)
}


3.	Find the largest of three numbers.


var threeNumbers = [25, 100, 50 ];
var highestNumber = [0];

for ( var i = 0; i < threeNumbers.length; i++) {
    if ( highestNumber < threeNumbers[i]){
        highestNumber = threeNumbers[i];
    }
}
console.log(highestNumber);


4.Convert Celsius to Fahrenheit.

var celsius = 30;

var Fahrenheit = (celsius*9/5) +32;
//  Formula: F = (C × 9/5) + 32
console.log(Fahrenheit);

5.Calculate the sum of all numbers from 1 to 100 using a loop.


var sum = 0;
for (var i = 1; i <= 100; i++ ){
   sum += i;
}
console.log(sum);

6.Find the length of a string.

var String = "hellow world";
var LenthOfString = String.length;
console.log(LenthOfString);

7.Convert a string to uppercase and lowercase.
 
var text = "string";
var Upper = text.toUpperCase();
var Lower = text.toLowerCase();
console.log(Upper);
console.log(Lower);

8.Count how many vowels are in a given string.

var text = "iam king of my world";
text = text.toLowerCase();
var Gona = 0;
for (var i = 0; i < text.length; i++){
    var count = text[i];
    if ( count === 'a' ||  count === 'e'|| count === 'i'|| count === 'o'||count === 'u' ){
        Gona++;
    }
}
console.log(Gona);


9.Reverse a string without using built-in methods

var text = "Hello World";
var reversed = "";

// Loop through the string from end to start
for (var i = text.length - 1; i >= 0; i--) {
  reversed += text[i];
}

console.log(  text);
console.log(  reversed);

10.Check if a string is a palindrome.

Program to check if a string is a palindrome

var text = "sir";
var reversed = "";

// Convert string to lowercase to ignore case
text = text.toLowerCase();

// Reverse the string manually
for (var i = text.length - 1; i >= 0; i--) {
  reversed += text[i];
}

// Check if original and reversed strings are the same
if (text === reversed) {
  console.log(text + " is a palindrome.");
} else {
  console.log(text + " is not a palindrome.");
}



11.Check if a number is positive, negative, or zero.


var number = -5;

if (number > 0) {
  console.log(number + " a positive number.");
} else if (number < 0) {
  console.log(number + " a negative number.");
} else {
  console.log(" number is zero.");
}


11. Program to check voting eligibility

var Boyos = 10; // You can change this value

if (Boyos >= 18) {
  console.log(" vote dite parbai ");
} else {
  console.log(" vote dite partai nai ");
}


12.Program to compare two numbers

var  numOne = 35;
var  numTwo = 25;

if (numOne > numTwo) {
  console.log(numOne,"ita hoilo boro " ,numTwo , "taki" );
} else if (numTwo > numOne) {
  console.log(numTwo ,"ita hoilo boro " , numOne , "taki");
} else {
  console.log("Both  are equal.");
}


14. Program to check if a year is a leap year

var year = 2025;

if ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)) {
  console.log(year + " is leap year.");
} else {
  console.log(year + " is not leap year.");
}
   

//17. Program to find the largest number in an array

var numbers = [10, 25, 5, 70, 30];
var largest = numbers[0]; // Assume the first element is the largest

for (var i = 1; i < numbers.length; i++) {
  if (numbers[i] > largest) {
    largest = numbers[i];
  }
}

console.log( largest);
