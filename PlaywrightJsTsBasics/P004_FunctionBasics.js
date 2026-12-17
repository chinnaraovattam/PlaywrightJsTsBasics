/*
To perform functionlaty group of statement we define within functionlaty
1. Function declartion
2. Function Expression
     2.1 anonymous function
     2.2 arrow function(short hand function)

     */


     var fname1 = "chinna";
    let email1 = "fuck@gamil.com";
      const location = "US";

console.log(fname1,email1, location);
     console.log("--------------------")
     function test1()
     {
        console.log(" function declarion is calling");
     }

//call
  test1()
   console.log(typeof test1); //function

     //anonymous
     let test2 = function()
     {

     }

     //call
     test2()
     console.log(typeof test2); //function


     //arrow

     let test3 = () => {
        console.log("arrow function");
     }

     //call
     test3()
     console.log("===", typeof test3); //function

// calling local varibale in side function
     function show()
     {
        var fname1 = "chinna";
let email1 = "fuck@gamil.com";
const location = "US";
console.log(fname1, email1, location);

     }
     show( );

     //2.  trying  to call function varibale from out side

     function showin()
     {// local declaration
        var vname1 = "chinna";
let vemail1 = "fuck@gamil.com";
const vlocation = "US";
console.log(vname1)
     }

     showin()

     //trying to call from outside function
     //console.log(vlocation);// runtime error as vname1 is not defined
     //console.log(vname1) // runtime error as vname1 is not defined
     //console.log(vemail)// runtime error as vname1 is not defined

     //3 block scope
     if (true)
     {
     let t1 = "sel";
     const t2 = "pw";
     console.log(t1);
     console.log(t2);
     }
     //console.log(t1);// reference error
     //console.log(t2);// reference error

/*   -----Scope-----
1. Global : varibale declare inside js file and outside any block, 
function is called global scope variable which we can access everywhere in file
 - var , Let and const


 2. Funactional/Local
 Varibale declared inside any function then we can access it within function
 -var

 3. Block scope
 any thing which is enclosed within {} are called block scope
 varibale declared insdie block can access within box
 -let and const


 Scope:
 Var : Global + functional
 Let/Const: Global + Block
 
*/

// var >> Global and function   ;  
// var can redclare  and re-initialization

     var x= 10; //global
       if (true)
     {
        var x= 20; //block scope is not applicable for var,  value redeclartion 
        console.log(">>>>>>>>>>>>>>in block", x) //20
     }

console.log(">>>>>>>>>>>>>>out of block", x) //20


//let and Const    >> Global and block  ; 
// let cannot  redclare  and re-initialization, 
// can do only re-assign

let y=10; //global
if(true)
{

    let y=20;   //block, re-declaraion is not possible but here y at two different scope lavel y got declared
    // based on the level  the corresponing y value got retrned.
    console.log(">>>>>>>>>> 1 > 2y is >",y);//20
}
console.log(">>>>>>>>>>> 1y is  >", y)//10



const t=10;//global
if(true)
{
    const t= 20; // at different scope level
    console.log(t);// 20
}
console.log(t);//10


var a  = 10;
console.log(a);//10
function testaa()
{
   var a = 20;
   console.log(a); // 1. 20
   if(true)
     {
          var a =30; //block scope is not applicable for var
          console.log(a); //2.30
     }  
     console.log(a) //3.30   from inside if as it is re declared
}
console.log(a); //10
testaa();


let b  = 10; //Globl + block
console.log(b);//10
function testab()
{
   let b = 20;
   console.log(b); // 1. 20
   if(true)
     {
          let b =30; //
          console.log(b); //2.30
     }  
     console.log(b) //3.20   
}
testab();
console.log(b); //10






