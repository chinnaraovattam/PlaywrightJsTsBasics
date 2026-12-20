/*
Switch case used to validate multiple conditions  
-Performance wise switch is better tahn ladder if/nested if

Swirch (Key)
{
case value1:
    
bereak;
case value2:
    
bereak;
default:

break;

}
*/

let color = "red";

switch (color) {
    case 'green':
        console.log("Go");
        break;
    case 'red':
         console.log("STOP");
        break;
    case 'yellow':
         console.log("Ready");
        break;
    default:
         console.log("Signal error");
        break;
}

/*
- Break is applicable to switch and Loop(  eg: for, do while)
- exit the control from switch or loop
if no break,  it will execiute the valid block fisrt,  
then the controller moves to all other blocks after the valid condition block and retrun values for those too
*/

let browser = "webkit".toLowerCase();

switch (browser) {
    case 'chrome': case 'chromium': case 'edge':
        console.log("chrome");
        break;
    case 'webkit':
    case 'WEBKIT':
         console.log("webkit");
        break;
    case 'firefox':
         console.log("firefox");
        break;
    default:
         console.log("running on default browser or different browser");
        break;
}