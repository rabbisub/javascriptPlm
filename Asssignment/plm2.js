function  onlyCharacter(str) { 
          // You have to write your code here 
        if(typeof str === 'string'){
           str = str.replace(/\s+/g, '').toUpperCase();           
            return str;            
        }
        else{
            return "Invalid";
        }

 } 
 console.log(onlyCharacter(" ha ck m e 1 @ru.c  n  " ));