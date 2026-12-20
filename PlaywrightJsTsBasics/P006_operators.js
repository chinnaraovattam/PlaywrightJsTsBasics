/*
Javascript Operators
========================
1.Arithemetic Operator: +,-,*,/,%
2.Unary operator(perform operations on one operand) ++ --
3.Relational Operators 
---------------------------
>,>=,<,<=,!=, 
equality based operator
---------------------
== (loose equality) vs === (strict equality)

4.Ternary Operator consdition?true:false
5.Logical Operator
-----------------------
 &&(AND) ||(OR) !(NOT)
*/

console.log("---------Arithemetic Operators-----");

let num1=100,num2=5;
console.log(num1+num2);//105
console.log("Addition is: "+num1+num2);//Addition is: 1005
console.log("Addition is: "+(num1+num2));//Addition is: 105
console.log("Subtarction is: "+(num1-num2));
console.log("Division is: "+(num1/num2));
console.log("Multiplication is: "+(num1*num2));
console.log("Modulus is: "+(num1%num2));

console.log("-------Interview Question-------");

console.log(90/0);//Infinity
console.log(-180/0);//-Infinity
console.log("Hi"/0);//NaN (Not a number)
console.log("Hi"*100);//NaN
console.log(undefined+100);//NaN
console.log(0/10);//0;
console.log(null/100);//0
console.log(0/0);//NaN
console.log(89.77/0);//Infinity

console.log('-------------');

//Numric representation of null=0
console.log(Number(null));//0

//Numric representation of true =1
console.log(Number(true));//1

//Numric representation of false=0
console.log(Number(false));//0

console.log(Number(undefined));//NaN
console.log(Number("Hi"));//NaN

/*
JavaScript follows a conversion rule:
An empty string converted into a number produces zero.
It treats an empty or whitespace-only string as zero during numeric conversion.
*/
//"" empty string is falsy value 0
let a=" ";
console.log(Boolean(a));//true
//"" or " " value in number 0
console.log(Number(a));//0

let b="";
console.log(Boolean(b));//false
//"" or " " value in number 0
console.log(Number(a));//0

console.log("----------------------")
/*
Increment ++
1. Pre increment   ++num >>  num = num+1  >>  Value increment first and then we use it
2. post increment  num++  >>  num = num+1  >>  Value will use fisrt and then increment 

Decrement --
1. Pre decrement   --num >>  num = num-1  >>  Value decrement first and then we use it
2. post decrement  num--  >>  num = num-1  >>  Value will use fisrt and then decrement
*/

let x = 100;
console.log(x); //100
console.log(++x); //101

let y = 200;
console.log(y); //200
console.log(y++); //200   // not immidiate action
console.log(y); //201


let m = 100;
console.log(m); //100
console.log(--m); //99

let n = 200;
console.log(n); //200
console.log(n--); //200   // not immidiate action
console.log(n); //199


let i=89
let j=i++
console.log(i);  //90
console.log(j);  //89


let c= 47
let d=c++
console.log(c);  //48
console.log(d);  //47

let p = 70;
let q= ++p;
console.log(p);  //71
console.log(q);  //71

let r = 65;
let s= r--;
console.log(r);  //64
console.log(s);  //65


let k = 125;
let l= --k;
console.log(r);  //124
console.log(s);  //124


let t = 20;
let o = t-- + t ++  // L  >>> R
console.log(t);  // 20
console.log(o);  //20 + 19


// short hand operators      +=    -=    *=    /=       

let e = 10 ;
console.log (e) ;  //10
e+= 30; // e=e+30  =>   e= 40 
console.log (e) ; 

let e1 = 50;
e1-= 40  //10
console.log(e1);// 50-40 = 10

let r1 = 70;
r1*=10 ; //r1 =  70*10  = 700
r1/=7 ;  //r1 = 700/7 = 100

/* Relational operator 
<   , <= , >, >=, !=

Equality 
1. loose equality   ==   2 == '2'

in loose equality value will be coerced(type will convert and then compare) and the value compare 
for edge cases  it will be true

2. Strict equality   ===    // recomended    2===2
compare fisrt 

for all Relational operator    the return value should be true/false

*/

console.log ( "100" == 100); //true
console.log ( "100" === 100); //false
console.log(undefined == null); // true
console.log(0 == false); // true

console.log ( 100 === 100); //true
console.log(undefined === null); // false


/*
Logical opertor

&&    ||       !  

*/



/*
Ternary operator

it ia short hnad for if satement 

condition?true:false

*/

let age = 20

if (age >=18)
{
console.log("Adult");  // Adult
}else{
console.log("minor");
}


age>=18?console.log("Adult"):console.log("minor");   // Adult