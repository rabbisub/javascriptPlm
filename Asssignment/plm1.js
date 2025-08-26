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


console.log(totalFine());