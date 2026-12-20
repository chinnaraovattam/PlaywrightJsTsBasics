/*
Loop: any statement to run multiple times
1. for loop
- when number of iterations are fix
- eg: calendar/date picker days 30,31 feb 28/29
- dropdown, lsit, menu with fixed number of options

2. while loop  
- Alos called entry controlled loop
- When number of iteration are not fixed
- Eg: any action where number of steps are not fixed
- Pagination where number of pages are not fixed
- Dynamic List/options

3. do-while loop
- do while is exit controlled loop
- One time execution/iteartion which is not based on condition status
- ex: one time iteartion

Arry/object
============
- for...in loop
- for...of loop
*/

let i=1;  //intialize
while (i<=5)  //condition
{
    console.log("print", i);
    i++;  // increment
}

//sum of the digits 
let num="123646", rem, sum=0;
while(num>0)
{
rem=num%10
num=Math.floor(num/10);
sum=sum+rem;
}
console.log(sum)




//reverse numbr
let num1="145678", rem1, reverse=0;
while(num1>0)
{
rem1=num1%10
num1=Math.floor(num1/10);
reverse=reverse*10 + rem1
}
console.log(reverse)


//Palindrome  121
//Amstrong  153  1^3 + 5^3 + 3^3


