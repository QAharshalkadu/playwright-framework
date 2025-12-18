// function defination
function greet() {
    console.log('Greets...');
}
greet();
// function defination with return type
function greetUser(username) {
    console.log('Greets to ${username}');
}
greetUser('harshal');
greetUser('kadu');
// function with parameters and return type
function add(a, b) {
    return a + b;
}
var sum = add(20, 30);
console.log("The sum is: ", +sum);
// function with optional parameters
//optional parameter
function greetPerson(name, age) {
    if (age) {
        console.log("Hello ".concat(name, ", age ").concat(age));
    }
    else {
        console.log("Hello ".concat(name));
    }
}
greetPerson("Alice", 25); // Hello Alice, age 25
greetPerson("Bob"); // Hello Bob
// function with default parameters
function multiply(a, b) {
    if (b === void 0) { b = 2; }
    return a * b;
}
console.log(multiply(5)); // 10 (uses default 2)
console.log(multiply(5, 3)); // 15
//Function return multiple values[By using Tuples: TypeScript feature array with return multiple values of different types]
function getUserInfo() {
    return ["Chandu", 25];
}
var _a = getUserInfo(), name1 = _a[0], age = _a[1];
console.log(name1); // "Chandu"
console.log(age); // 25
/*Advantages of Functions
======================
Advantage           Description
Reusability         Use the same function multiple times
Modularity          Divide program into smaller parts
Readability         Makes code clean and clear
Easy Debugging      Fix issues easily in small units
Avoid Duplication   No repeating code
Flexibility         Works with different inputs
Easy Maintenance    Change logic in one place only.*/
