timer =  3601

  
  
   
function selector(){
    
     numbers = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "20", "21", "22", "23", "24", "25", "26", "27", "28", "29", "30", "31", "32", "33", "34", "35", "36", "37", "38", "39", "40", "41", "42", "43", "44", "45", "46", "47", "48", "49", "50", "51", "52", "53", "54", "55", "56", "57", "58", "59", "60", "61", "62", "63", "64", "65", "66", "67", "68", "69", "70", "71", "72", "73", "74", "75", "76", "77", "78", "79", "80", "81", "82", "83", "84", "85", "86", "87", "88", "89", "90", "91", "92", "93", "94", "95", "96", "97", "98", "99", "100"]
     answers = ["B","C","A","C","C","C","B","C","B","B","B","B","B","B","B","C","B","B","B","A","C","D","B","C","B","B","B","C","B","C","B","C","A","C","B","C","A","B","A","B","B","C","B","A","A","B","A","B","B","B","B","C","A","B","C","C","A","B","B","A","C","B","D","D","B","C","C","B","A","C","B","B","C","B","C","B","A","B","B","B","B","C","B","B","C","C","B","B","A","C","C","B","A","C","C","B","A","C","A","C"]
     let score = 0
    
    
    for(let i = 0;i<answers.length;i++){
            let select = document.getElementById("question"+i)
             let selected = select.value
             if(selected === answers[i]){
                 score += 1;
                      
  
                 
               }
               else{
                   let failedq = document.getElementById("failed")
                   let ansf = document.createElement("p")
                   ansf.style.color = "red"
                   ansf.innerHTML = "you failed No:"+ (i+1)
                   failedq.appendChild(ansf)
                   
                   }
                   
            
                      
                      
              
            
                
            
        
        
        
         }
          for(let answer = 0;answer<answers.length;answer++){ 
                         let teller = document.getElementById("anst")
                           let panswer = document.createElement("p")
                           panswer.innerHTML ="No:"+numbers[answer] +" - "+ answers[answer]
                           teller.appendChild(panswer)
              } 
    
     
     const scorer = document.getElementById("score")
     const scorert = document.getElementById("score-text")
     scorer.style.display = "block"
     scorert.innerHTML = score
     
     const progress = document.querySelector("progress");
     progress.style.display = "inline"
     progress.value = score;
     
     
     alert("your score is "+ score)
     
  }
  
    

const  timerdiv = document.getElementById('timer')
  const intervalId = setInterval(() => {
  timer--;
  if(timer === 0){  
         clearInterval(intervalId)
         selector()
        
     }

  timerdiv.innerHTML= `${Math.floor(timer/3600)}:${Math.floor((timer%3600) / 60).toString().padStart(2, '0')}:${String(timer % 60).padStart(2, '0')}`;

  
  
  
   
 
}, 1000); // 1000 milliseconds = 1 second


let input = document.getElementById("input")
let buttons = document.querySelectorAll("button")
let value = "";
 
let arr = Array.from(buttons);

arr.forEach((button)=>{
    button.addEventListener("click", (e)=>{
         if(e.target.innerHTML == "=") { 
                value = eval(value)
          
        input.value = value
         }
        
         else if(e.target.innerHTML == "AC"){  
         value = "";
         input.value = value;
         }
        
         else if(e.target.innerHTML == "x"){  
         value = "";
         input.value = value;
         }
        
 else if(e.target.innerHTML == "Submit"){  
         value = "";
         input.value = value;
         }
        
        

          else if(e.target.innerHTML == "%"){  
         value = value/100;
         input.value = value;
         }
         
         else if(e.target.innerHTML == "DEL"){  
         
         value = value.substring(0, value.length-1);
         input.value = value;
         }
         
         else{
             value += e.target.innerHTML;
             input.value = value
         }
    })
})

 function showCalc(){ 
  let calc = document.getElementById("calc");
  calc.style.display = 'flex';
  
  }
  
  function removeCalc(){ 
  let calc = document.getElementById("calc");
  calc.style.display = 'none';
  
  }
  


