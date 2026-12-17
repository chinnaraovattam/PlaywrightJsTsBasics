/*
Hiosting : Js moves varibale declaration to the top of their scope  
default initialization before intialization/declarion of variable
TDZ >  initaialize inside  temporal dead zone, it can happen only for Var, not for Let/Const

- javascript behaviour where declartion always processed before code execution
- javascript processes declartion during the creation phase before executing code line by line
- Varaiables and function declarations are processed before any code is  executed

- var type varibales and function declarations are fully hoisted
- let and const type variables and  function expressions( anonymous functions  + arrow ) functions are 
also hoisted but they never initialize duting creation phase, 
thye remain inside TDZ so before intializaion , if we call , we get reference error


What is the Temporal Dead Zone (TDZ)? 
The Temporal Dead Zone (TDZ) is the time between when a variable 
is hoisted and when it is initialized (assigned a value) in the code. 
During this period, accessing the variable will throw a 
ReferenceError — even though the variable exists in memory

*/


console.log(a); // undefined  //intialize inside creation (TDZ) and fully Hoisted
var a = 10;
console.log("after declaration",a) //10

//console.log(b); // Cannot access 'b' before initialization  , Not fully hoisted and remain in TDZ
let b = 20;
console.log("after declaration",b)

//console.log(pi); // Cannot access 'b' before initialization,  Not fully hoisted and remain in TDZ
const pi=3.14;
console.log("after declaration",pi)


// function declaration is fully hoisted but function expressions are not fully hoisting 

testRegister(); //calling function before declartion
function testRegister()
{
    console.log(" Test login feature")
}
testRegister();


//anonymous function Hoisting
//testLogin() //reference error
let testLogin = function()
{

    console.log(" Test login feature")  
}

//Arrow function Hoisting
//testLoginpage() //reference error
let testLoginpage = () => {
    console.log(" Test login feature");
}