/** Problem -01 ( Divide the Asset ) */ 
var area = 800; 
//write your code here 
area = area / 2;
console.log(area);




/** Problem -02 ( Cycle or Laptop ) */ 
var money = 9999; 
//write your code here 

if (money >= 25000) {
    console.log("Laptop");
}
else if (money >= 10000){
    console.log("Cycle");
}

else {
    console.log("Chocolate");
}





/** Problem -03 ( Medicine Planner ) */ 
var lastDay = 11; 
//write your code here 

for (var i=1; i<=lastDay; i++) {

    if (i% 3== 0){
        console.log("medicine");
    }
    else{
        console.log("rest")
    }

}




/** Problem 04 - (Delete / Store) */ 
var fileName= "pdfData.jpg"; 
//write your code here 

if (fileName.startsWith("#") || fileName.endsWith(".pdf") || fileName.endsWith(".docx")){
    console.log("Store");
}
else {
    console.log("Delete");
}



/** Problem 05 - ( PH Email Generator )  */ 
var student= { name: "monu" , roll: 99,department:"eee"  } ; 
//write your code here 

var email = student.name + student.roll + "." + student.department + "@ph.ac.bd";
console.log(email);




/** Problem 06 :  (Current Salary )  */ 
var experience = 40; 
var startingSalary = 30000; 
//write your code here 

for (var i=1; i<=experience; i++){
    incrementSalary = startingSalary * .05;
    startingSalary += incrementSalary;

    
}
console.log(startingSalary.toFixed(2))

