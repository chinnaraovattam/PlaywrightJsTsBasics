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

for(let i=1; i<=5; i++)
{
    console.log("print",i)
}

for(let i=5; i>=1; i--)
{
    console.log("print",i)// reverse order
}

/*for(;;)
{
   console.log("print")   // print   for infinte times
}
*/

// factorial for 5
let fact=1;
for(let num=5;num>=1;num--)
{
    fact=fact*num;  // or fact*=num
}
console.log(fact)


//sum of 100 number
let sum=0;
for(let i=1;i<=100;i++)
{
    sum+=i;  
}
console.log(sum)


//odd and even
let num=0;
for(let i=1;i<=25;i++)
{
if(i%2 === 0) 
{
console.log("even", `${i}`);
}
else 
{
  console.log("odd", `${i}`);
}
}
