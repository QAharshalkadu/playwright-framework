let greet = function()// Anonymous function and variable expression
{
    console.log("Hello from Anonymous function")
}
greet()

numbers = [1, 2, 3, 4];

numbers.forEach(function(num) {
    console.log(num * 2);
});


setTimeout(function() {
    console.log("Executed after 2 seconds");
}, 2000);

(function()
{
    console.log("Immediately Invoked function expression-IIFE")
})()

// Arrow function as anonymous function
let multiply = (a:number, b:number):number => {
   return a * b
}

console.log(`Mul=${multiply(100,200)}`)

// Using anonymous function with filter method predicate function which returns either true or false
let ages1 = [12, 25, 17, 40, 32];

let adults1 = ages1.filter(function(ages1) {
    return ages1 >= 18;
});

console.log(adults1); // Output: [25, 40, 32]

/////////////////////Rest Parameter/////////////////////
console.log('==================Rest Parameter======================')
function greetPerson(...name:string[])
{
    console.log(`Names is ${name}`)
}
greetPerson('Ravi',"Chandu",'Sam',"Latha","Murali")

//////////////////////Rest Parameter with other parameters///////////////////
function showDetails(id: number, ...skills: string[]) {
    console.log("ID:", id);
    console.log("Skills:", skills);
}

showDetails(101, "Playwright", "TypeScript", "Cucumber");
