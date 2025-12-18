var alpha:string[]
alpha = ["1","2","3","4","5"]
console.log('First Value in the Array:',alpha[0])
console.log('Second Value in the Array:',alpha[1])
console.log('No of elements in the Array:',alpha.length)
alpha[1] = "100"
console.log('======Modified Array===============')
console.log(alpha)

//Array of numbers
console.log('======Array of object===============')
let arr_names:number[] = new Array(10)

for(let i=0;i<arr_names.length;i++)
{
    arr_names[i] = i * 2;
    console.log(arr_names[i])
}

var names:string[] = new Array("Mary","Tom","Jack","Jill")

for(var i = 0;i<names.length;i++) {
    console.log(names[i])
}

console.log("===========Push Method=================")
var numbers = new Array(1, 4, 9);
var length = numbers.push(10)
console.log("new numbers is : " + numbers,"==>", numbers.length );
length = numbers.push(20);
console.log("new numbers is : " + numbers,"==>", numbers.length );

console.log("===========POP Method=================")
var numbers = [1, 4, 9];

var element = numbers.pop();
console.log("element is : " + element );
console.log("new numbers is : " + numbers, );

var element = numbers.pop();
console.log("element is : " + element );
console.log("new numbers is : " + numbers, );

console.log("===========Unshift Method=================")
var arr = new Array("orange", "mango", "banana", "sugar");
var length = arr.unshift("water");
console.log("Returned array is : " + arr );
console.log("Length of the array is : " + length );

console.log("===========shift Method=================")
var arr = new Array("orange", "mango", "banana", "sugar");
var element1= arr.shift();
console.log("element is : " + element1 );
console.log("Returned array is : " + arr );

console.log("===========Reverse Method=================")
var arr1 = [0, 1, 2, 3].reverse();
console.log("Reversed array is : " + arr1 );

console.log("===========Slice Method=================")
var arr = ["orange", "mango", "banana", "sugar", "tea"];
console.log("arr.slice( 1, 2) : " + arr.slice( 1, 2) );
console.log("arr.slice( 1, 3) : " + arr.slice( 1, 3) );
console.log("arr.slice( 1, 4) : " + arr.slice( 1, 4) );