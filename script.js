console.log("hello")
console.error("")
console.warn("")

const v = 23
console.log(v)
console.log(`hey there whats the count man v = ${v}`)



// to collect the user input in backend
const prompt = require("prompt-sync")()

const u  = prompt("type something")
console.log(u)


// datatypes

// string
// Boolean
// Number
// undefined -> when we dont know anything
// null --> when we explicitly define the value as null


// variables

var h = "hello"
h = "world"

let x = 3 // where we declare the4 value later
x = 7

const velocity = 34 // which is not changed


//  IMPORTANT
// Var is function scoped while let, const are the block scoped . Means like let is initialised inside the if statement then it cannot be use outside the if coindition however thats not the case if we are using var because it is funcion scoped



const z  = 6
const y = "7"

console.log(z+y)  
// we will get the 67, baaically causes due to the type conversion 6 is converted to string and then string concatenation occurs

const num1= "123"
const num2 =2
console.log(num1*num2)


console.log(Number(num1) + num2)

// parseInt is also a fucntion

console.log("1" ==  1) 
// it will ive true
//  so basially the double equality do the type conversioon however === is a strict one

console.log("1" === 1)
// it will give false

// !== not equal to 


// LOGICAL opertors are same as that of cpp


// conditional staements

if(true){
    console.log("")
} else if(false){
    console.log("")
}else{
    console.log("")
}


// ternary condtion

const cid = 2 < 3? "okay cool" : "no"


// switch statement

const value = 3

switch(value){
    case 3:
        console.log("3")
        break
    case 4:
        console.log("4")
        break
    default:
        console.log("hello")
        break
}



//  arrays

const arr = [1,2,3,4,true]
// the aove is perfectly fine
console.log(arr)

const array2 = new Array(5)
console.log(array2)


const array3 = Array.from("hello")

array2.push(4) // push it at the end
array2.pop() // remove the last element

array2.shift() // remove the first element and the returns it


array2.unshift("new") // add the new value at the start

console.log(array2.indexOf("o"))

console.log(array2.lastIndexOf("l"))

console.log(array2.includes("l")) // boolean to give wheter the string contains l or not


// concatenation of array 2 into the arr3
const arr3 = arr.concat(array2)
console.log(arr3)

// we can even use join 
const str = arr.join("|")
console.log(str)


// slice method

const arr4 = arr.slice(1,3) // 3 not included, only index 1,2
console.log(arr4)


// splice -> t remove  splice(index, no-of-elements to remove)

const arr5 = arr.splice(1,1)
console.log(arr5)
console.log(arr)