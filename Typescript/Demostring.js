// String declaration using single quotes, double quotes, and backticks
var str4 = 'hello world';
var str5 = "hello world welcome";
var str = "hello world";
var str6 = str + str5;
console.log(str6);
console.log("Search item in string:", str4.search('world'));
//Access charcters from string using Index
var message = "Hello World!";
console.log("Character at index 1 is => " + message[1]);
console.log("Character at index 6 is => " + message[6]);
// String declaration using String object
var str1 = new String('shahid');
// Typeof operator in string
var x = "Hello";
console.log(typeof x); // "string"
var y = new String("Hello");
console.log(typeof y); // "object"
// String methods in TypeScript
var word = "Hello";
console.log(word.charAt(1)); // e
console.log(word[1]); // e
// Length of string
var word2 = "Hello";
console.log("lenght of srting: " + word2.length); // 4
// String search methods
var text1 = "Playwright is fast";
console.log(text1.includes("fast")); // true
console.log(text1.includes("slow")); // false
// String slice and substring methods
var str2 = "Automation Testing";
console.log(str2.startsWith("Auto")); // true
console.log(str2.endsWith("Testing")); // true
// Extracting parts of a string
var text = "Automation";
console.log(text.substring(0, 5)); // Autom
console.log(text.substring(5)); // ation
// Splitting and replacing strings
var fruits = "apple,banana,grapes";
console.log(fruits.split(","));
// Trimming and replacing strings
var data = "   Chandu   ";
console.log(data.trim()); // "Chandu"
// Replacing string content
var msg = "I like Java";
console.log(msg.replace("Java", "TypeScript"));
// Concatenating strings
var a = "Hello";
var b = "World";
console.log(a.concat(" ", b)); // Hello World
// Difference between == and ===
console.log('============Difference between (== & ===)==============');
console.log(5 == ("5"));
console.log(5 ===("5"));
