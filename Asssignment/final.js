function totalFine(fare) { 
          // You have to write your code here 

          if (fare <=0 ||typeof fare ==='string'){
            return "Invalid";
          }
          else{
            fine= fare + (fare * 0.2) + 30;
            return fine;
          }
}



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




 function  bestTeam( player1, player2 ) { 
          // You have to write your code here 

        if (typeof player1 !== 'object' || typeof player2 !== 'object') {
            return "Invalid";
        }

        const total1= player1.foul + player1.cardY + player1.cardR;
        const total2= player2.foul + player2.cardY + player2.cardR;

        if(total1 < total2) {
            return player1.name;
        }else if(total2 < total1){
            return player2.name;
        }else{
            return "Tie";
        }

} 




function  isSame(arr1 , arr2 ) { 
          // You have to write your code here 
        if(!Array.isArray(arr1)|| !Array.isArray(arr2)) {
            return "Invalid";
        }
        if(arr1.length !== arr2.length){
            return false;
        }
        for(let i=0; i<arr1.length; i++){
            if(arr1[i]!==arr2[i]){
                return false;
            }
        }
        return true;

} 










function  resultReport( marks ) { 
          // You have to write your code here 
          if(!Array.isArray(marks)){
            return "Invalid";
          }

          if(marks.length === 0){
            return {finalScore:0, pass: 0, fail: 0};

          }
          let total=0;
          let countPass=0;
          let countFail=0;

          for(let mark of marks){
                total =total + mark;
                if(mark >= 40){
                    countPass++;
                }else{
                    countFail++;
                }
          }

          const avg=Math.round(total/marks.length);
          
          return{
            finalScore: avg,
            pass: countPass,
            fail: countFail
          };


}









