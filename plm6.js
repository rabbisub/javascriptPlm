/** Problem 06 :  (Current Salary )  */ 
var experience = 40; 
var startingSalary = 30000; 
//write your code here 

for (var i=1; i<=experience; i++){
    incrementSalary = startingSalary * .05;
    startingSalary += incrementSalary;

    
}
console.log(startingSalary.toFixed(2))