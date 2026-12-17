  var x= 10; //global
     function test(){
     if (true)
     {
        var x= 20; //block scope is not applicable for var: value redeclartion
        console.log("1>>" + x) 
     }
     var x= 30;
     console.log("2>>" + x)
    }
  
console.log("3>>" + test()) //20

var x=10;//global
if(true)
{
    var x=20;//block scope is not applicable for var : value redeclare

}

console.log("4>>" +x);//20