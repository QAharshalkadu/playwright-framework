
// String declaration using single quotes, double quotes, and backticks
let str4: string = 'hello world'
let str5: string = "hello world welcome"
let str: string = `hello world`;
let str6: string = str + str5;
console.log(str6);
console.log("Search item in string:", str4.search('world')) ;

//Access charcters from string using Index
let message: string = "Hello World!";
console.log("Character at index 1 is => " + message[1]);
console.log("Character at index 6 is => " + message[6]);

// String declaration using String object
let str1: String = new String('shahid');

// Typeof operator in string
let x: string = "Hello";
console.log(typeof x); // "string"

let y: String = new String("Hello");
console.log(typeof y); // "object"

// String methods in TypeScript
let word = "Hello";
console.log(word.charAt(1));   // e
console.log(word[1]);          // e

// Length of string
let word2 = "Hello";
console.log("lenght of srting: " + word2.length);  // 4

// String search methods
let text1 = "Playwright is fast";
console.log(text1.includes("fast"));   // true
console.log(text1.includes("slow"));   // false

// String slice and substring methods
let str2: string = "Automation Testing";
console.log(str2.startsWith("Auto"));    // true
console.log(str2.endsWith("Testing"));   // true

// Extracting parts of a string
let text: string = "Automation";
console.log(text.substring(0, 5));      // Autom
console.log(text.substring(5));         // ation

// Splitting and replacing strings
let fruits = "apple,banana,grapes";
console.log(fruits.split(",")); 

// Trimming and replacing strings
let data = "   Chandu   ";
console.log(data.trim());    // "Chandu"

// Replacing string content
let msg = "I like Java";
console.log(msg.replace("Java", "TypeScript"));

// Concatenating strings
let a = "Hello";
let b = "World";
console.log(a.concat(" ", b)); // Hello World

// Difference between == and ===
console.log('============Difference between (== & ===)==============')
console.log(5 == Number("5"));
console.log(5 === Number("5"));




