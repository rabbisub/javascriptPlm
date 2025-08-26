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

console.log(resultReport(200  ));